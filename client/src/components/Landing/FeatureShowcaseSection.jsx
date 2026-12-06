import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Table2,
  Wallet,
  LineChart,
  ArrowRightLeft,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Check,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const WALKTHROUGH_STEPS = [
  {
    id: 'ai-review',
    lightboxIndex: 3,
    icon: Camera,
    accent: '#818CF8',
    title: 'AI Screenshot Extraction & Price Guard',
    description:
      'Snap screenshots from Zerodha, Groww, Binance, or MetaMask. Our 4-tier AI pipeline extracts every ticker, quantity, and screenshot price — then flags live quote discrepancies before anything touches your ledger.',
    bullets: [
      'Bulk Price Strategy: lock screenshot prices or switch to live quotes in one click',
      'Per-row auto-fetch & symbol search for unlisted or wrapped tokens',
      'Mandatory staging review with target wallet assignment',
    ],
    screenshot: '/screenshots/ai-review-modal.png',
    width: 1432,
    height: 836,
    frameTitle: 'ExtractionReviewModal · Verify Extracted Holdings & Prices',
  },
  {
    id: 'holdings',
    lightboxIndex: 4,
    icon: Table2,
    accent: '#2DD4BF',
    title: 'High-Density Holdings & Inline Editing',
    description:
      'View all Crypto, US & Indian Stocks, AMFI Mutual Funds, and Cash positions in one unified table. Edit quantities or buy prices inline with optimistic updates and automatic rollback.',
    bullets: [
      'Filter by All, Crypto, Stocks, Funds, or Cash',
      'Switch P&L basis instantly between 24H, 7D, and 30D',
      '7-day trend sparklines & allocation bars per position',
    ],
    screenshot: '/screenshots/holdings-table.png',
    width: 1830,
    height: 804,
    frameTitle: 'HoldingsPage · Multi-Asset Portfolio Table',
  },
  {
    id: 'wallets',
    lightboxIndex: 5,
    icon: Wallet,
    accent: '#F59E0B',
    title: 'Hierarchical Custody Wallets',
    description:
      'Keep cold hardware vaults, centralized exchanges, Indian brokerages, and emergency cash organized under dedicated wallets with automated allocation weights and 24h P&L attribution.',
    bullets: [
      'Toggle seamlessly between Table and Card views',
      'Track asset mix breakdown (Crypto, Stock, Cash) per wallet',
      'Safe cascading delete with typed confirmation guard',
    ],
    screenshot: '/screenshots/wallets.png',
    width: 1822,
    height: 783,
    frameTitle: 'WalletsPage · 9 Custody Sources Unified',
  },
  {
    id: 'analytics',
    lightboxIndex: 6,
    icon: LineChart,
    accent: '#10B981',
    title: 'Quantitative Analytics & Drawdown Tracking',
    description:
      'Go beyond simple balance totals. Inspect hourly net-worth snapshots, peak-to-trough underwater drawdown curves, Herfindahl concentration risk, and unrealized capital gains.',
    bullets: [
      'Multi-timeframe net-worth curve (1D, 1W, 1M, 3M, 1Y, All)',
      'ATH & Underwater Drawdown curve with recovery distance',
      'Cost-basis profit & ROI leaderboard across all assets',
    ],
    screenshot: '/screenshots/analytics-overview.png',
    secondaryScreenshot: '/screenshots/analytics-drawdown.png',
    width: 1837,
    height: 820,
    frameTitle: 'AnalyticsPage · Historical Performance & Risk',
  },
  {
    id: 'transactions',
    lightboxIndex: 8,
    icon: ArrowRightLeft,
    accent: '#A78BFA',
    title: 'Complete Transaction Audit Trail',
    description:
      'Every buy, sell, swap, transfer, deposit, and withdrawal stays searchable and filterable — and pins directly as interactive markers onto your Portfolio Value Over Time chart.',
    bullets: [
      'Filter across 10 transaction types with instant search',
      'From/To asset pairs with USD valuation history',
      'Automatic synchronization with chart trade pins',
    ],
    screenshot: '/screenshots/transactions.png',
    width: 1837,
    height: 833,
    frameTitle: 'TransactionsPage · Full Portfolio Ledger',
  },
];

export default function FeatureShowcaseSection({ onOpenLightbox }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [analyticsSubView, setAnalyticsSubView] = useState('overview');
  const stepRefs = useRef([]);

  useEffect(() => {
    const elements = stepRefs.current.filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: '-36% 0px -42% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentStep = WALKTHROUGH_STEPS[activeIndex] || WALKTHROUGH_STEPS[0];
  const isAnalyticsWithSecondary =
    currentStep.id === 'analytics' && analyticsSubView === 'drawdown';
  const displayedSrc = isAnalyticsWithSecondary
    ? currentStep.secondaryScreenshot
    : currentStep.screenshot;
  const displayedLightboxIdx = isAnalyticsWithSecondary ? 7 : currentStep.lightboxIndex;

  const handleSelectStep = (idx) => {
    setActiveIndex(idx);
    const el = stepRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="feature-showcase"
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '110px 24px',
        maxWidth: 1220,
        margin: '0 auto',
      }}
    >
      <ScrollReveal>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <h2
            style={{
              fontSize: 'clamp(32px, 4.6vw, 52px)',
              fontWeight: 800,
              color: 'var(--l-text)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              margin: '0 0 14px',
            }}
          >
            Built for how real investors actually track wealth
          </h2>
          <p style={{ fontSize: 17, color: 'var(--l-muted)', maxWidth: 580, margin: '0 auto', lineHeight: 1.6 }}>
            Scroll through each workspace below to inspect the live screens powering your portfolio.
          </p>
        </div>
      </ScrollReveal>

      <div className="landing-showcase-grid">
        {/* Left Column: Scrolling Narrative Steps */}
        <div className="landing-showcase-steps">
          {WALKTHROUGH_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = idx === activeIndex;
            return (
              <div
                key={step.id}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                data-step-index={idx}
              >
                <button
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  className={`landing-showcase-step${isActive ? ' active' : ''}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 11,
                        background: `${step.accent}20`,
                        border: `1px solid ${step.accent}44`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: step.accent,
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: 18,
                        fontWeight: 700,
                        color: isActive ? '#FFFFFF' : 'var(--l-text)',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {step.title}
                    </h3>
                  </div>

                  <p style={{ fontSize: 14, color: 'var(--l-muted)', lineHeight: 1.6, margin: '0 0 14px' }}>
                    {step.description}
                  </p>

                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
                    {step.bullets.map((b) => (
                      <li
                        key={b}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 8,
                          fontSize: 13,
                          color: isActive ? 'rgba(244,245,248,0.88)' : 'var(--l-caption)',
                          lineHeight: 1.45,
                        }}
                      >
                        <Check size={14} color={step.accent} style={{ marginTop: 3, flexShrink: 0 }} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </button>

                {/* Mobile/Tablet Inline Screenshot */}
                <div className="landing-showcase-mobile-shot">
                  <div className="landing-screen-frame">
                    <img
                      src={step.screenshot}
                      alt={step.title}
                      loading="lazy"
                      decoding="async"
                      onClick={() => onOpenLightbox?.(step.lightboxIndex)}
                      style={{ width: '100%', height: 'auto', display: 'block', cursor: 'zoom-in' }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Sticky Live Screenshot Stage (Desktop >= 1080px) */}
        <div className="landing-showcase-sticky">
          <div className="landing-screen-frame">
            {/* Chrome */}
            <div className="landing-screen-chrome">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <div className="landing-screen-dots">
                  <span style={{ background: '#FF5F57' }} />
                  <span style={{ background: '#FEBC2E' }} />
                  <span style={{ background: '#28C840' }} />
                </div>
                <span
                  style={{
                    fontSize: 12,
                    color: 'var(--l-muted)',
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {currentStep.frameTitle}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {currentStep.id === 'analytics' && (
                  <div
                    style={{
                      display: 'inline-flex',
                      padding: 2,
                      borderRadius: 8,
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      gap: 2,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setAnalyticsSubView('overview')}
                      style={{
                        padding: '4px 9px',
                        borderRadius: 6,
                        border: 'none',
                        fontSize: 11,
                        fontWeight: 600,
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        background: analyticsSubView === 'overview' ? '#10B981' : 'transparent',
                        color: analyticsSubView === 'overview' ? '#07070C' : 'var(--l-muted)',
                      }}
                    >
                      Performance
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnalyticsSubView('drawdown')}
                      style={{
                        padding: '4px 9px',
                        borderRadius: 6,
                        border: 'none',
                        fontSize: 11,
                        fontWeight: 600,
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        background: analyticsSubView === 'drawdown' ? '#10B981' : 'transparent',
                        color: analyticsSubView === 'drawdown' ? '#07070C' : 'var(--l-muted)',
                      }}
                    >
                      ATH & Gains
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => onOpenLightbox?.(displayedLightboxIdx)}
                  className="landing-expand-btn"
                >
                  <Maximize2 size={12} />
                  Full Size
                </button>
              </div>
            </div>

            {/* Active Screenshot Display */}
            <div
              onClick={() => onOpenLightbox?.(displayedLightboxIdx)}
              style={{
                position: 'relative',
                background: '#090910',
                padding: 16,
                minHeight: 400,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'zoom-in',
              }}
            >
              <img
                key={displayedSrc}
                src={displayedSrc}
                alt={currentStep.title}
                loading="lazy"
                decoding="async"
                className="landing-stage-image-enter"
                style={{
                  width: '100%',
                  height: 'auto',
                  maxHeight: 500,
                  objectFit: 'contain',
                  borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'block',
                }}
              />
            </div>

            {/* Footer Controls & Step Dots */}
            <div
              style={{
                padding: '12px 16px',
                background: 'var(--l-surface-2)',
                borderTop: '1px solid var(--l-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {WALKTHROUGH_STEPS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Jump to ${s.title}`}
                    onClick={() => handleSelectStep(idx)}
                    style={{
                      width: idx === activeIndex ? 26 : 8,
                      height: 8,
                      borderRadius: 999,
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      background: idx === activeIndex ? s.accent : 'rgba(255,255,255,0.18)',
                      transition: 'width 0.25s ease, background 0.25s ease',
                    }}
                  />
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button
                  type="button"
                  aria-label="Previous feature screen"
                  onClick={() => handleSelectStep((activeIndex - 1 + WALKTHROUGH_STEPS.length) % WALKTHROUGH_STEPS.length)}
                  className="landing-lightbox-icon-btn"
                  style={{ width: 30, height: 30 }}
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  aria-label="Next feature screen"
                  onClick={() => handleSelectStep((activeIndex + 1) % WALKTHROUGH_STEPS.length)}
                  className="landing-lightbox-icon-btn"
                  style={{ width: 30, height: 30 }}
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
