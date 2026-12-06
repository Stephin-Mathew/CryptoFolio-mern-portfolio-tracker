import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, ScanLine, Cpu, ShieldCheck, ArrowRight, Maximize2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const PIPELINE_TIERS = [
  {
    tier: 'Tier 1',
    name: 'Gemini Vision Multimodal',
    detail: 'Reads ticker, quantity, and valuation straight from pixels.',
    color: '#818CF8',
  },
  {
    tier: 'Tier 2',
    name: 'Gemini Text + Local OCR',
    detail: 'Pre-computed Tesseract.js + Sharp OCR prevents latency drops.',
    color: '#38BDF8',
  },
  {
    tier: 'Tier 3',
    name: 'Groq & OpenRouter Race',
    detail: 'Concurrent Promise.any race guarantees resilient fallback.',
    color: '#10B981',
  },
  {
    tier: 'Tier 4',
    name: 'Interactive Price Guard',
    detail: 'Flags quote diffs & resolves NSE/AMFI tickers before saving.',
    color: '#F59E0B',
  },
];

export default function ExtractionPipelineSection({ onOpenLightbox }) {
  const sectionRef = useRef(null);
  const [scanActive, setScanActive] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setScanActive(true);
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="ai-pipeline"
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '100px 24px',
        maxWidth: 1220,
        margin: '0 auto',
      }}
    >
      <ScrollReveal>
        <div style={{ textAlign: 'center', marginBottom: 54 }}>
          <h2
            style={{
              fontSize: 'clamp(30px, 4.4vw, 48px)',
              fontWeight: 800,
              color: 'var(--l-text)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              margin: '0 0 14px',
            }}
          >
            From brokerage screenshot to structured holdings in seconds
          </h2>
          <p style={{ fontSize: 16.5, color: 'var(--l-muted)', maxWidth: 620, margin: '0 auto', lineHeight: 1.6 }}>
            Upload up to 10 screenshots at once. Our 4-tier extraction engine parses every position and checks live market prices before committing.
          </p>
        </div>
      </ScrollReveal>

      {/* Side-by-side real workflow */}
      <div className="landing-pipeline-grid">
        {/* Step 1: Upload Modal Screenshot with animated scan beam */}
        <ScrollReveal direction="left">
          <div className="landing-screen-frame">
            <div className="landing-screen-chrome">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ScanLine size={14} color="#818CF8" />
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--l-text)' }}>
                  1. Drop Screenshots
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox?.(2)}
                className="landing-expand-btn"
              >
                <Maximize2 size={12} />
                Zoom
              </button>
            </div>
            <div
              onClick={() => onOpenLightbox?.(2)}
              style={{
                position: 'relative',
                overflow: 'hidden',
                cursor: 'zoom-in',
                background: '#0B0B12',
              }}
            >
              <img
                src="/screenshots/ai-extraction-modal.png"
                alt="AI Screenshot Extraction Upload Modal"
                width={717}
                height={587}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
              {scanActive && <div className="landing-scan-beam" aria-hidden="true" />}
            </div>
          </div>
        </ScrollReveal>

        {/* Center: 4-Tier Engine Stack */}
        <ScrollReveal delay={100}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              padding: '8px 4px',
              minWidth: 250,
            }}
          >
            {PIPELINE_TIERS.map((item) => (
              <div
                key={item.tier}
                style={{
                  background: 'rgba(14, 14, 23, 0.9)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  borderRadius: 13,
                  padding: '12px 14px',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: item.color, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    {item.tier}
                  </span>
                  <ArrowRight size={13} color="rgba(244,245,248,0.35)" />
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--l-text)', marginBottom: 3 }}>
                  {item.name}
                </div>
                <div style={{ fontSize: 12, color: 'var(--l-muted)', lineHeight: 1.45 }}>
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Step 2: Interactive Review Modal Screenshot */}
        <ScrollReveal direction="right" delay={180}>
          <div className="landing-screen-frame">
            <div className="landing-screen-chrome">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShieldCheck size={14} color="#10B981" />
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--l-text)' }}>
                  2. Verify Prices & Commit
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox?.(3)}
                className="landing-expand-btn"
              >
                <Maximize2 size={12} />
                Zoom
              </button>
            </div>
            <div
              onClick={() => onOpenLightbox?.(3)}
              style={{
                position: 'relative',
                overflow: 'hidden',
                cursor: 'zoom-in',
                background: '#0B0B12',
              }}
            >
              <img
                src="/screenshots/ai-review-modal.png"
                alt="Verify Extracted Holdings and Prices Modal"
                width={1432}
                height={836}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
