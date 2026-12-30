import mongoose from 'mongoose';

const resultItemSchema = new mongoose.Schema(
  {
    symbol: { type: String, required: true },
    // Which source was used: 'cmc' | 'coingecko' | 'yahoo' | 'mfapi' | 'fallback' | 'override' | 'stablecoin' | 'exchange_rate_api'
    source: { type: String, default: 'unknown' },
    // Final price stored at fetch time
    price: { type: Number, default: 0 },
    // Asset classification
    assetType: { type: String, enum: ['crypto', 'stock', 'mutual_fund', 'cash', 'fiat'], default: 'crypto' },
    // Whether this symbol was fetched successfully
    success: { type: Boolean, default: false },
    // HTTP status code or network error code (kept for diagnostics)
    statusCode: { type: Number },
    // Error details stored only when success === false
    error: { type: String },
    errorDetails: { type: String },
    // Target URL stored only when success === false (for failed fetch debugging)
    url: { type: String },
    // Ticker mapping info (only set when mapped)
    mappedFrom: { type: String },
    mappedTo: { type: String },
    // Change percentages fetched
    change24h: { type: Number },
    change7d: { type: Number },
    change30d: { type: Number },
    // Currency of native quote (omitted when 'USD' to save space)
    currency: { type: String },
    priceInr: { type: Number },
    navInr: { type: Number },
  },
  { _id: false }
);

const priceFetchLogSchema = new mongoose.Schema(
  {
    // The batch run ID — all symbols fetched in the same invocation share this
    batchId: {
      type: String,
      required: true,
      index: true,
    },
    // Trigger type: 'cron' | 'manual_refresh' | 'page_load' | 'cache_miss' | 'initial'
    trigger: {
      type: String,
      enum: ['cron', 'manual_refresh', 'page_load', 'cache_miss', 'initial'],
      default: 'cache_miss',
    },
    // Total symbols requested in this batch
    totalSymbols: {
      type: Number,
      default: 0,
    },
    // How many succeeded
    successCount: {
      type: Number,
      default: 0,
    },
    // How many failed (fell back to fallback/baseline)
    failCount: {
      type: Number,
      default: 0,
    },
    // Duration of the entire batch fetch in ms
    durationMs: {
      type: Number,
      default: 0,
    },
    // Per-symbol results array (compact — static metadata like logoUrl/schemeName lives on PriceCache)
    results: [resultItemSchema],
    // Timestamp of the fetch
    fetchedAt: {
      type: Date,
      default: Date.now,
    },
    // Daily archive retention marker (one representative log per completed IST day preserved indefinitely)
    isDailyArchive: {
      type: Boolean,
      default: false,
    },
    // Calendar date in IST ('YYYY-MM-DD') set when isDailyArchive === true
    archiveDay: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Query & retention indexes (no TTL index — daily archive logs are preserved indefinitely)
priceFetchLogSchema.index({ fetchedAt: -1 });
priceFetchLogSchema.index({ isDailyArchive: 1, fetchedAt: 1 });
priceFetchLogSchema.index(
  { archiveDay: 1 },
  {
    unique: true,
    partialFilterExpression: {
      isDailyArchive: true,
      archiveDay: { $type: 'string' },
    },
  }
);

export const PriceFetchLog = mongoose.model('PriceFetchLog', priceFetchLogSchema);
