import cron from 'node-cron';
import { PriceFetchLog } from '../models/PriceFetchLog.js';

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;
export const LOG_RETENTION_DAYS = 15;

let isMaintenanceRunning = false;
let indexesVerified = false;

/**
 * Return calendar date 'YYYY-MM-DD' in IST (Asia/Kolkata, fixed UTC+05:30).
 */
export function getIstDayString(date = new Date()) {
  const istShifted = new Date(new Date(date).getTime() + IST_OFFSET_MS);
  return istShifted.toISOString().slice(0, 10);
}

/**
 * Return UTC [startUtc, endUtc) bounds for an IST calendar day ('YYYY-MM-DD').
 */
export function getIstDayBoundsUtc(dayStr) {
  const midnightUtcIfUtc = Date.parse(`${dayStr}T00:00:00.000Z`);
  const startUtc = new Date(midnightUtcIfUtc - IST_OFFSET_MS);
  const endUtc = new Date(startUtc.getTime() + ONE_DAY_MS);
  return { startUtc, endUtc };
}

/**
 * Return the IST day string strictly `days` ago from `now` in IST.
 * Logs from days `< cutoffDayStr` have completed > `retentionDays` ago.
 */
export function getIstDayStringDaysAgo(days, now = new Date()) {
  const todayIst = getIstDayString(now);
  const { startUtc } = getIstDayBoundsUtc(todayIst);
  const targetIstDate = new Date(startUtc.getTime() - days * ONE_DAY_MS + IST_OFFSET_MS);
  return targetIstDate.toISOString().slice(0, 10);
}

/**
 * Safely drop legacy 30-day TTL index & unused results.symbol index,
 * and ensure the current schema indexes (including partial unique archiveDay) exist.
 */
export async function ensurePriceFetchLogIndexes({ dryRun = false } = {}) {
  const report = { droppedIndexes: [], synced: false };
  try {
    const existingIndexes = await PriceFetchLog.collection.indexes();
    for (const idx of existingIndexes) {
      const isTtl = idx.expireAfterSeconds !== undefined;
      const isUnusedSymbolIdx = idx.name === 'results.symbol_1';
      if (isTtl || isUnusedSymbolIdx) {
        report.droppedIndexes.push({
          name: idx.name,
          reason: isTtl ? `legacy TTL (${idx.expireAfterSeconds}s)` : 'unused results.symbol multikey index',
        });
        if (!dryRun) {
          await PriceFetchLog.collection.dropIndex(idx.name);
          console.log(`🧹 [log-archive] Dropped legacy PriceFetchLog index: ${idx.name}`);
        }
      }
    }
  } catch (err) {
    // Collection may not exist yet on a fresh DB (code 26 = NamespaceNotFound)
    if (err.code !== 26 && err.codeName !== 'NamespaceNotFound') {
      throw err;
    }
  }

  if (!dryRun) {
    await PriceFetchLog.syncIndexes();
    indexesVerified = true;
    report.synced = true;
  }

  return report;
}

/**
 * Select the best representative full-batch log for a completed IST day.
 * Prioritizes: existing archive -> completeness (totalSymbols) -> full-batch trigger
 * -> higher success rate/count -> fewer failures -> latest timestamp.
 */
export async function selectBestRepresentativeLogForDay(dayStr) {
  const { startUtc, endUtc } = getIstDayBoundsUtc(dayStr);

  const [best] = await PriceFetchLog.aggregate([
    {
      $match: {
        fetchedAt: { $gte: startUtc, $lt: endUtc },
      },
    },
    {
      $addFields: {
        _isArchive: { $cond: [{ $eq: ['$isDailyArchive', true] }, 1, 0] },
        _hasSymbols: { $cond: [{ $gt: ['$totalSymbols', 0] }, 1, 0] },
        _isBatchTrigger: { $cond: [{ $in: ['$trigger', ['cron', 'manual_refresh']] }, 1, 0] },
        _successRate: {
          $cond: [
            { $gt: ['$totalSymbols', 0] },
            { $divide: ['$successCount', '$totalSymbols'] },
            0,
          ],
        },
      },
    },
    {
      $sort: {
        _isArchive: -1,
        _hasSymbols: -1,
        totalSymbols: -1,
        _isBatchTrigger: -1,
        _successRate: -1,
        successCount: -1,
        failCount: 1,
        fetchedAt: -1,
      },
    },
    { $limit: 1 },
    {
      $project: {
        _id: 1,
        batchId: 1,
        trigger: 1,
        totalSymbols: 1,
        successCount: 1,
        failCount: 1,
        fetchedAt: 1,
        isDailyArchive: 1,
      },
    },
  ]);

  return best || null;
}

/**
 * Archive one representative log for every completed IST day and clean up
 * non-archived logs older than `retentionDays` (after verifying archive existence).
 */
export async function runDailyPriceLogMaintenance({
  retentionDays = LOG_RETENTION_DAYS,
  dryRun = false,
  now = new Date(),
} = {}) {
  if (isMaintenanceRunning) {
    console.log('⏭️ [log-archive] Maintenance already running — skipping overlapping execution.');
    return { skipped: true };
  }

  isMaintenanceRunning = true;
  const summary = {
    skipped: false,
    dryRun,
    todayIst: getIstDayString(now),
    retentionCutoffDay: getIstDayStringDaysAgo(retentionDays, now),
    completedDaysFound: 0,
    daysAlreadyArchived: 0,
    daysNewlyArchived: 0,
    daysCleaned: 0,
    logsDeleted: 0,
    verificationSkippedDays: [],
    archivedPreview: [],
  };

  try {
    if (!indexesVerified && !dryRun) {
      await ensurePriceFetchLogIndexes({ dryRun: false });
    }

    const { startUtc: startOfTodayIst } = getIstDayBoundsUtc(summary.todayIst);

    // Discover all completed IST calendar days currently present in PriceFetchLog
    const dayBuckets = await PriceFetchLog.aggregate([
      {
        $match: {
          fetchedAt: { $lt: startOfTodayIst },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: '%Y-%m-%d',
              date: '$fetchedAt',
              timezone: '+05:30',
            },
          },
          totalCount: { $sum: 1 },
          archivedCount: {
            $sum: { $cond: [{ $eq: ['$isDailyArchive', true] }, 1, 0] },
          },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    summary.completedDaysFound = dayBuckets.length;

    for (const bucket of dayBuckets) {
      const dayStr = bucket._id;
      if (!dayStr) continue;

      let archivedDoc = await PriceFetchLog.findOne({
        archiveDay: dayStr,
        isDailyArchive: true,
      })
        .select('_id batchId fetchedAt totalSymbols successCount failCount')
        .lean();

      // Step 1: Ensure this completed day has an archived representative log
      if (archivedDoc) {
        summary.daysAlreadyArchived += 1;
      } else {
        const candidate = await selectBestRepresentativeLogForDay(dayStr);
        if (!candidate) continue;

        if (dryRun) {
          summary.daysNewlyArchived += 1;
          summary.archivedPreview.push({
            day: dayStr,
            batchId: candidate.batchId,
            totalSymbols: candidate.totalSymbols,
            successCount: candidate.successCount,
            failCount: candidate.failCount,
          });
          archivedDoc = candidate;
        } else {
          try {
            const updated = await PriceFetchLog.findOneAndUpdate(
              { _id: candidate._id, isDailyArchive: { $ne: true } },
              { $set: { isDailyArchive: true, archiveDay: dayStr } },
              { new: true }
            )
              .select('_id batchId fetchedAt totalSymbols successCount failCount')
              .lean();

            if (updated) {
              archivedDoc = updated;
              summary.daysNewlyArchived += 1;
            } else {
              // Concurrent update or already archived — re-read
              archivedDoc = await PriceFetchLog.findOne({
                archiveDay: dayStr,
                isDailyArchive: true,
              })
                .select('_id batchId')
                .lean();
            }
          } catch (dupErr) {
            if (dupErr.code === 11000) {
              archivedDoc = await PriceFetchLog.findOne({
                archiveDay: dayStr,
                isDailyArchive: true,
              })
                .select('_id batchId')
                .lean();
            } else {
              throw dupErr;
            }
          }
        }
      }

      // Step 2: For days strictly older than retentionDays, delete redundant logs ONLY after verifying archive exists
      if (dayStr < summary.retentionCutoffDay && bucket.totalCount > 1) {
        const { startUtc: dayStart, endUtc: dayEnd } = getIstDayBoundsUtc(dayStr);

        if (dryRun) {
          if (!archivedDoc?._id) {
            summary.verificationSkippedDays.push(dayStr);
            continue;
          }
          const wouldDelete = await PriceFetchLog.countDocuments({
            fetchedAt: { $gte: dayStart, $lt: dayEnd },
            _id: { $ne: archivedDoc._id },
            isDailyArchive: { $ne: true },
          });
          if (wouldDelete > 0) {
            summary.daysCleaned += 1;
            summary.logsDeleted += wouldDelete;
          }
          continue;
        }

        // Strict pre-delete verification against MongoDB
        const verifiedArchive = await PriceFetchLog.findOne({
          archiveDay: dayStr,
          isDailyArchive: true,
        })
          .select('_id')
          .lean();

        if (!verifiedArchive) {
          console.warn(`⚠️ [log-archive] Skipping deletion for ${dayStr}: archived log verification failed.`);
          summary.verificationSkippedDays.push(dayStr);
          continue;
        }

        const delResult = await PriceFetchLog.deleteMany({
          fetchedAt: { $gte: dayStart, $lt: dayEnd },
          _id: { $ne: verifiedArchive._id },
          isDailyArchive: { $ne: true },
        });

        if (delResult.deletedCount > 0) {
          summary.daysCleaned += 1;
          summary.logsDeleted += delResult.deletedCount;
        }
      }
    }

    if (!dryRun && (summary.daysNewlyArchived > 0 || summary.logsDeleted > 0)) {
      console.log(
        `📦 [log-archive] Maintenance complete — archived ${summary.daysNewlyArchived} day(s), deleted ${summary.logsDeleted} redundant log(s) older than ${retentionDays}d.`
      );
    }

    return summary;
  } finally {
    isMaintenanceRunning = false;
  }
}

/**
 * Initialize daily archive & 15-day cleanup cron job (12:15 AM IST every day),
 * plus a non-blocking startup catch-up pass for any missed days during downtime.
 */
export function initPriceLogArchiveCron() {
  console.log('⏱️ Initializing PriceFetchLog archive cron job (runs daily at 12:15 AM IST)...');

  // Startup index sync + missed-days catch-up (delayed slightly so startup HTTP traffic isn't contended)
  setTimeout(() => {
    runDailyPriceLogMaintenance().catch((err) => {
      console.error('❌ [log-archive] Startup catch-up failed:', err.message);
    });
  }, 5000);

  cron.schedule(
    '15 0 * * *',
    async () => {
      console.log(`🕛 [log-archive] 12:15 AM IST daily log maintenance triggered at ${new Date().toISOString()}`);
      try {
        await runDailyPriceLogMaintenance();
      } catch (err) {
        console.error('❌ [log-archive] Daily cron failed:', err.message);
      }
    },
    { timezone: 'Asia/Kolkata' }
  );
}
