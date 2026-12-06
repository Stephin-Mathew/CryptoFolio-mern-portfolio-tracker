import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  TrendingDown,
  Sparkles,
  Camera,
  Wallet,
  PlusCircle,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import LandingPage from '../components/Landing/LandingPage';
import { useCurrency } from '../context/CurrencyContext';
import { computePortfolio, compute30dReturn } from '../utils/portfolioMetrics';
import { useWallets } from '../context/WalletContext';
import { PortfolioValueChart } from '../components/Analytics/PortfolioValueChart';
import { HoldingsPanel } from '../components/Holdings/HoldingsPanel';
import { WalletWeightCard } from '../components/Analytics/WalletWeightCard';
import { TopMoversCard } from '../components/Analytics/TopMoversCard';
import { DailyPnlBarCard } from '../components/Analytics/DailyPnlBarCard';

// ── Onboarding Launchpad for first-time / zero-holding users ──────
function OnboardingLaunchpad({ onOpenUploadModal, onOpenAddWalletModal, onOpenAddHoldingModal, onDismiss }) {
  return (
    <div
      className="card"
      style={{
        padding: 'clamp(20px, 3.5vw, 36px)',
        borderRadius: 'var(--radius-card, 16px)',
        background: 'var(--card-bg)',
        border: '1px solid rgba(99, 102, 241, 0.3)',
        boxShadow: '0 8px 32px rgba(99, 102, 241, 0.08)',
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}
    >
      {/* Welcome Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ maxWidth: 640 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '3px 10px',
              borderRadius: 999,
              background: 'rgba(99, 102, 241, 0.12)',
              color: 'var(--accent, #6366F1)',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.4px',
              textTransform: 'uppercase',
              marginBottom: 12,
            }}
          >
            <Sparkles size={12} />
            Getting Started
          </div>
          <h2 style={{ fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 700, letterSpacing: '-0.8px', color: 'var(--text-primary)', margin: '0 0 8px', lineHeight: 1.2 }}>
            Welcome to your unified portfolio cockpit
          </h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
            Track crypto, equities, and cash across all custody sources in real time. Choose how you'd like to bring in your first assets to unlock live analytics:
          </p>
        </div>

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            style={{
              background: 'transparent',
              border: '1px solid var(--card-border)',
              borderRadius: 8,
              padding: '6px 12px',
              fontSize: 12,
              color: 'var(--text-muted)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; }}
          >
            Explore empty cockpit
          </button>
        )}
      </div>

      {/* 3 Action Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 16,
        }}
      >
        {/* Path 1: AI Screenshot Import (Fastest) */}
        <div
          className="card"
          style={{
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: 'var(--shell-bg)',
            border: '1px solid rgba(99, 102, 241, 0.35)',
            position: 'relative',
            borderRadius: 14,
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent, #6366F1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Camera size={20} />
              </div>
              <span className="chip chip-positive" style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px' }}>
                Fastest · 30 Sec
              </span>
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 6px' }}>
              Screenshot OCR Import
            </h3>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5, margin: '0 0 16px' }}>
              Drop a screenshot from Binance, Zerodha, Metamask, or your brokerage. Automated OCR extracts symbols, quantities, and prices in seconds.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenUploadModal}
            className="btn-primary"
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              fontSize: 13,
              fontWeight: 600,
              padding: '10px 16px',
              borderRadius: 10,
              cursor: 'pointer',
            }}
          >
            Upload Screenshot <ArrowRight size={14} />
          </button>
        </div>

        {/* Path 2: Dedicated Custody Wallet */}
        <div
          className="card"
          style={{
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: 'var(--shell-bg)',
            border: '1px solid var(--card-border)',
            position: 'relative',
            borderRadius: 14,
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(16, 185, 129, 0.15)', color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Wallet size={20} />
              </div>
              <span className="chip chip-neutral" style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px' }}>
                Custody Setup
              </span>
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 6px' }}>
              Create First Wallet
            </h3>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5, margin: '0 0 16px' }}>
              Establish a dedicated wallet (e.g. Cold Storage, Binance, Vanguard, or Cash Emergency Fund) to categorize custody and track weights.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAddWalletModal}
            className="btn-primary"
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              fontSize: 13,
              fontWeight: 600,
              padding: '10px 16px',
              borderRadius: 10,
              cursor: 'pointer',
            }}
          >
            Create Wallet <ArrowRight size={14} />
          </button>
        </div>

        {/* Path 3: Direct Manual Position */}
        <div
          className="card"
          style={{
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: 'var(--shell-bg)',
            border: '1px solid var(--card-border)',
            position: 'relative',
            borderRadius: 14,
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <PlusCircle size={20} />
              </div>
              <span className="chip chip-neutral" style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px' }}>
                Direct Entry
              </span>
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 6px' }}>
              Add Single Asset
            </h3>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5, margin: '0 0 16px' }}>
              Quickly add any crypto token, stock, mutual fund, or cash balance with custom buy price and quantity to calculate real P&L and ROI.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAddHoldingModal}
            className="btn-primary"
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              fontSize: 13,
              fontWeight: 600,
              padding: '10px 16px',
              borderRadius: 10,
              cursor: 'pointer',
            }}
          >
            Add Holding <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Feature Highlights Strip */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', borderTop: '1px solid var(--divider-2)', paddingTop: 16, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-secondary)' }}>
          <CheckCircle2 size={15} color="var(--positive)" />
          <span>Real-time price feeds for Crypto, Equities & Mutual Funds</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-secondary)' }}>
          <CheckCircle2 size={15} color="var(--positive)" />
          <span>Multi-currency base denominators (USD, INR, BTC, HYPE)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-secondary)' }}>
          <CheckCircle2 size={15} color="var(--positive)" />
          <span>Automated P&L timeline with transaction markers</span>
        </div>
      </div>
    </div>
  );
}

// Shimmer placeholder for stat cards
function StatCardSkeleton() {
  return (
    <div className="card shimmer" role="status" aria-busy="true" aria-label="Loading statistic" style={{ minHeight: 110 }} />
  );
}

// Single stat card
function StatCard({ label, value, subLine, subIsPositive, subTrail, loading, isHero }) {
  if (loading) return <StatCardSkeleton />;
  return (
    <div
      className={`card ${isHero ? 'hero-stat-card' : ''}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        background: isHero ? 'var(--shell-bg)' : 'var(--card-bg)',
        border: isHero ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid var(--card-border)',
        boxShadow: isHero ? '0 4px 16px rgba(99, 102, 241, 0.08)' : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: isHero ? 13 : 13, fontWeight: isHero ? 600 : 400, color: isHero ? 'var(--text-primary)' : 'var(--text-muted)' }}>
          {label}
        </div>
      </div>
      <div
        className="stat-value"
        style={{
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          fontVariantNumeric: 'tabular-nums',
          fontSize: isHero ? 'clamp(24px, 2.5vw, 30px)' : undefined,
          fontWeight: isHero ? 700 : undefined,
        }}
      >
        {value}
      </div>
      {subLine != null ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 500, flexWrap: 'wrap', minHeight: 18 }}>
          {subIsPositive === true && <TrendingUp size={12} color="var(--positive)" aria-hidden="true" />}
          {subIsPositive === false && <TrendingDown size={12} color="var(--negative)" aria-hidden="true" />}
          <span style={{ color: subIsPositive === true ? 'var(--positive)' : subIsPositive === false ? 'var(--negative)' : 'var(--text-muted)' }}>
            {subLine}
          </span>
          {subTrail && <span style={{ color: 'var(--text-muted)' }}>{subTrail}</span>}
        </div>
      ) : (
        <div style={{ minHeight: 18 }} />
      )}
    </div>
  );
}

export function OverviewPage({
  isAuthenticated,
  holdings = [],
  prices = {},
  loading,
  onOpenAuthModal,
  onOpenAddWalletModal,
  onOpenAddHoldingModal,
  onOpenUploadModal,
  onOpenJsonExtractModal,
  onRefreshPrices,
  rowStatuses,
}) {
  const { fmt, fmtDelta, fmtPct } = useCurrency();
  const { wallets } = useWallets();

  const [onboardingDismissed, setOnboardingDismissed] = useState(() => {
    try {
      return localStorage.getItem('apex_onboarding_dismissed') === 'true';
    } catch (e) {
      return false;
    }
  });

  const handleDismissOnboarding = () => {
    setOnboardingDismissed(true);
    try {
      localStorage.setItem('apex_onboarding_dismissed', 'true');
    } catch (e) { }
  };

  const metrics = useMemo(
    () => computePortfolio(holdings, prices, wallets),
    [holdings, prices, wallets]
  );

  const return30d = useMemo(
    () => compute30dReturn(metrics.perSymbol, prices, metrics.totalValue),
    [metrics.perSymbol, prices, metrics.totalValue]
  );

  // 30-day date label
  const since30Label = (() => {
    const d = new Date();
    d.setDate(d.getDate() - 30);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  })();

  if (!isAuthenticated) {
    return <LandingPage onOpenAuthModal={onOpenAuthModal} />;
  }

  const isZeroState = !loading && holdings.length === 0;

  if (isZeroState && !onboardingDismissed) {
    return (
      <div className="page-container overview-page" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <h1 className="sr-only">Getting Started</h1>
        <OnboardingLaunchpad
          onOpenUploadModal={onOpenUploadModal}
          onOpenAddWalletModal={onOpenAddWalletModal}
          onOpenAddHoldingModal={onOpenAddHoldingModal}
          onDismiss={handleDismissOnboarding}
        />
      </div>
    );
  }

  return (
    <div className="page-container overview-page" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h1 className="sr-only">Portfolio Overview</h1>

      {/* Reopen onboarding banner when empty and user chose to explore */}
      {isZeroState && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 18px',
            borderRadius: 12,
            background: 'rgba(99, 102, 241, 0.08)',
            border: '1px solid rgba(99, 102, 241, 0.25)',
            fontSize: 13,
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-secondary)' }}>
            <Sparkles size={16} color="var(--accent, #6366F1)" />
            <span>Ready to add your first assets? Use the launchpad to get started quickly.</span>
          </div>
          <button
            type="button"
            onClick={() => setOnboardingDismissed(false)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--accent, #6366F1)',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: 13,
            }}
          >
            Open Getting Started Launchpad →
          </button>
        </div>
      )}

      {/* ── Row 1: Executive KPI Header (Hero Card 1.8fr + Supporting Quad 3.2fr) ── */}
      <div
        className="overview-kpi-row"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.8fr) minmax(0, 3.2fr)',
          gap: 16,
        }}
      >
        {/* 1. Hero Card: Total Portfolio Value */}
        <div
          className="card hero-stat-card"
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '18px 20px',
            position: 'relative',
            background: 'var(--shell-bg)',
            border: '1px solid rgba(99, 102, 241, 0.35)',
            boxShadow: '0 4px 18px rgba(99, 102, 241, 0.08)',
            borderRadius: 'var(--radius-card, 16px)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
              Total Portfolio Value
            </span>
          </div>

          <div style={{ margin: '8px 0 6px' }}>
            <div
              className="stat-value"
              style={{
                fontSize: 'clamp(28px, 3.2vw, 38px)',
                fontWeight: 700,
                letterSpacing: '-1px',
                lineHeight: 1.1,
                fontVariantNumeric: 'tabular-nums',
                color: 'var(--text-primary)',
              }}
            >
              {fmt(metrics.totalValue, true)}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
              <span
                className={`chip ${metrics.change24h.amount >= 0 ? 'chip-positive' : 'chip-negative'}`}
                style={{ fontSize: 12, padding: '3px 8px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                {metrics.change24h.amount >= 0 ? <TrendingUp size={13} aria-hidden="true" /> : <TrendingDown size={13} aria-hidden="true" />}
                {fmtDelta(metrics.change24h.amount, true)} ({fmtPct(metrics.change24h.pct)})
              </span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                Today vs yesterday
              </span>
            </div>
          </div>

          {/* Allocation & Scope strip */}
          <div style={{ borderTop: '1px solid var(--divider-2)', paddingTop: 8, marginTop: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)' }}>
              <span>Total Assets: {metrics.positionsCount}</span>
              <span>Across {metrics.walletCount} custody wallet{metrics.walletCount !== 1 ? 's' : ''}</span>
            </div>
          </div>
        </div>

        {/* Supporting KPI Quad */}
        <div
          className="kpi-supporting-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 16,
          }}
        >
          {/* 2. Today's Change */}
          <StatCard
            label="Today's Change"
            loading={loading}
            value={fmtDelta(metrics.change24h.amount, true)}
            subLine={fmtPct(metrics.change24h.pct)}
            subIsPositive={metrics.change24h.pct >= 0}
            subTrail="vs yesterday"
          />

          {/* 3. 30-Day Return */}
          {return30d ? (
            <StatCard
              label="30-Day Return"
              loading={loading}
              value={`${return30d.pct >= 0 ? '+' : ''}${return30d.pct.toFixed(1)}%`}
              subLine={fmtDelta(return30d.amount, true)}
              subIsPositive={return30d.pct >= 0}
              subTrail={`Since ${since30Label}`}
            />
          ) : (
            <StatCard
              label="30-Day Return"
              loading={loading}
              value="Accumulating"
              subLine="History building"
            />
          )}

          {/* 4. Dynamic Performance / Allocation Card (contextual, never a dead '—') */}
          {metrics.stockFundPnl.cost > 0 ? (
            <StatCard
              label="Stocks & Funds P&L"
              loading={loading}
              value={fmtDelta(metrics.stockFundPnl.amount, true)}
              subLine={fmtPct(metrics.stockFundPnl.pct)}
              subIsPositive={metrics.stockFundPnl.pct >= 0}
              subTrail="vs buy price"
            />
          ) : metrics.cryptoValue > 0 ? (
            <StatCard
              label="Crypto Assets"
              loading={loading}
              value={fmt(metrics.cryptoValue, true)}
              subLine={`${metrics.totalValue > 0 ? ((metrics.cryptoValue / metrics.totalValue) * 100).toFixed(0) : 0}% of portfolio`}
              subIsPositive={undefined}
            />
          ) : (
            <StatCard
              label="Active Wallets"
              loading={loading}
              value={`${metrics.walletCount} Connected`}
              subLine="All custody sources"
              subIsPositive={undefined}
            />
          )}

          {/* 5. Holdings Count */}
          <StatCard
            label="Tracked Positions"
            loading={loading}
            value={String(metrics.positionsCount)}
            subLine={`${metrics.walletCount} active source${metrics.walletCount !== 1 ? 's' : ''}`}
            subIsPositive={undefined}
          />
        </div>
      </div>

      {/* ── Row 2: Chart (flex 2.1) + Daily PnL Bar Card (flex 1.05) ── */}
      <div className="r1" style={{ display: 'flex', gap: 16 }}>
        <div className="card r1-chart-card" style={{ flex: 2.1, minWidth: 0, height: 380, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <PortfolioValueChart holdings={holdings} prices={prices} />
        </div>
        <div className="card r1-pnl-card" style={{ flex: 1.05, minWidth: 0, height: 380, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}>
          <DailyPnlBarCard
            holdings={holdings}
            prices={prices}
            metrics={metrics}
            loading={loading}
          />
        </div>
      </div>

      {/* ── Row 3: Asset Allocation & Table Matrix with prioritized space for Holdings ── */}
      <div className="r3" style={{ display: 'flex', gap: 16 }}>
        <div className="card r3-holdings-card" style={{ flex: 1.45, minWidth: 0, height: 340, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <HoldingsPanel
            perSymbol={metrics.perSymbol}
            prices={prices}
            loading={loading}
            onOpenAddHoldingModal={onOpenAddHoldingModal}
          />
        </div>
        <div className="card r3-wallet-card" style={{ flex: 1, minWidth: 0, height: 340, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <WalletWeightCard
            perWallet={metrics.perWallet}
            wallets={wallets}
            totalPositions={metrics.positionsCount}
            onOpenAddWalletModal={onOpenAddWalletModal}
          />
        </div>
        <div className="card r3-movers-card" style={{ flex: 1, minWidth: 0, height: 340, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <TopMoversCard movers={metrics.movers} />
        </div>
      </div>
    </div>
  );
}
