import React, { useRef } from 'react';
import { Maximize2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { useElementScrollProgress, useReducedMotion } from './useScrollProgress';

const ROW_ONE = [
  {
    lightboxIndex: 0,
    src: '/screenshots/overview-dark.png',
    title: 'Overview Cockpit (Dark)',
    tag: 'Live Net Worth',
  },
  {
    lightboxIndex: 4,
    src: '/screenshots/holdings-table.png',
    title: 'Multi-Asset Holdings Table',
    tag: 'Inline Edit',
  },
  {
    lightboxIndex: 6,
    src: '/screenshots/analytics-overview.png',
    title: 'Performance & Trade Pins',
    tag: 'Hourly Snapshots',
  },
  {
    lightboxIndex: 3,
    src: '/screenshots/ai-review-modal.png',
    title: 'AI Extraction Staging Review',
    tag: 'Price Guard',
  },
];

const ROW_TWO = [
  {
    lightboxIndex: 5,
    src: '/screenshots/wallets.png',
    title: '9 Custody Wallets Rollup',
    tag: 'Allocation Mix',
  },
  {
    lightboxIndex: 7,
    src: '/screenshots/analytics-drawdown.png',
    title: 'ATH Drawdown & Capital Gains',
    tag: 'Risk Analytics',
  },
  {
    lightboxIndex: 8,
    src: '/screenshots/transactions.png',
    title: 'Transactions Audit Ledger',
    tag: '10 Event Types',
  },
  {
    lightboxIndex: 1,
    src: '/screenshots/overview-light.png',
    title: 'Overview Cockpit (Light)',
    tag: 'Dual Theme',
  },
];

export default function DemoSection({ onOpenLightbox }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const progress = useElementScrollProgress(sectionRef, {
    startOffset: 1.0,
    endOffset: 0.0,
    settledValue: 0.5,
  });

  // Opposing horizontal scroll parallax (clamped cleanly so cards always stay framed)
  const shiftLeft = reducedMotion ? -120 : -40 - progress * 240;
  const shiftRight = reducedMotion ? -120 : -280 + progress * 240;

  return (
    <section
      id="screenshots-gallery"
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '100px 0 110px',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
        <ScrollReveal>
          <h2
            style={{
              fontSize: 'clamp(30px, 4.6vw, 50px)',
              fontWeight: 800,
              color: 'var(--l-text)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              margin: '0 0 14px',
            }}
          >
            Every screen in the workspace
          </h2>
          <p style={{ fontSize: 16.5, color: 'var(--l-muted)', maxWidth: 540, margin: '0 auto 52px', lineHeight: 1.6 }}>
            Scroll to glide through the live application surfaces — click any screen to inspect it full-size.
          </p>
        </ScrollReveal>
      </div>

      {/* Parallax Row 1 (moves left on scroll) */}
      <div style={{ marginBottom: 20, overflow: 'hidden', padding: '4px 0' }}>
        <div
          className="landing-gallery-track"
          style={{
            transform: `translate3d(${shiftLeft.toFixed(1)}px, 0, 0)`,
          }}
        >
          {ROW_ONE.map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={() => onOpenLightbox?.(card.lightboxIndex)}
              className="landing-gallery-card"
            >
              <img src={card.src} alt={card.title} loading="lazy" decoding="async" />
              <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--l-text)' }}>{card.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--l-caption)', marginTop: 2 }}>{card.tag}</div>
                </div>
                <span style={{ color: 'var(--l-muted)', display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11.5 }}>
                  <Maximize2 size={13} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Parallax Row 2 (moves right on scroll) */}
      <div style={{ overflow: 'hidden', padding: '4px 0' }}>
        <div
          className="landing-gallery-track"
          style={{
            transform: `translate3d(${shiftRight.toFixed(1)}px, 0, 0)`,
          }}
        >
          {ROW_TWO.map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={() => onOpenLightbox?.(card.lightboxIndex)}
              className="landing-gallery-card"
            >
              <img src={card.src} alt={card.title} loading="lazy" decoding="async" />
              <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--l-text)' }}>{card.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--l-caption)', marginTop: 2 }}>{card.tag}</div>
                </div>
                <span style={{ color: 'var(--l-muted)', display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11.5 }}>
                  <Maximize2 size={13} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
