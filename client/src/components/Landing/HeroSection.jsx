import React, { useRef, useState, useEffect } from 'react';
import { ArrowRight, Maximize2, Moon, Sun, Sparkles, Activity } from 'lucide-react';
import { useElementScrollProgress, useReducedMotion } from './useScrollProgress';

const HEADLINE_WORDS = [
  { text: 'Every', accent: false },
  { text: 'wallet.', accent: false },
  { text: 'Every', accent: false },
  { text: 'asset.', accent: false },
  { text: 'One', accent: true },
  { text: 'cockpit.', accent: false },
];

export default function HeroSection({ onOpenAuthModal, onOpenLightbox }) {
  const stageRef = useRef(null);
  const [wordsVisible, setWordsVisible] = useState(false);
  const [heroTheme, setHeroTheme] = useState('dark');
  const reducedMotion = useReducedMotion();

  // Flattens 3D perspective as the visitor scrolls down through the hero stage
  const unfold = useElementScrollProgress(stageRef, {
    startOffset: 0.95,
    endOffset: 0.25,
    settledValue: 1,
  });

  useEffect(() => {
    const timer = setTimeout(() => setWordsVisible(true), 60);
    return () => clearTimeout(timer);
  }, []);

  const rotateX = reducedMotion ? 0 : (1 - unfold) * 11;
  const scale = reducedMotion ? 1 : 0.94 + unfold * 0.06;
  const translateY = reducedMotion ? 0 : (1 - unfold) * 18;
  const leftParallaxY = reducedMotion ? 0 : (unfold - 0.5) * -36;
  const rightParallaxY = reducedMotion ? 0 : (unfold - 0.5) * 36;

  const currentShot = heroTheme === 'dark' ? '/screenshots/overview-dark.png' : '/screenshots/overview-light.png';
  const currentLightboxIndex = heroTheme === 'dark' ? 0 : 1;

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '112px 24px 88px',
        zIndex: 1,
        textAlign: 'center',
      }}
    >
      {/* Headline */}
      <h1
        style={{
          fontSize: 'clamp(40px, 6.4vw, 72px)',
          fontWeight: 800,
          color: 'var(--l-text)',
          lineHeight: 1.07,
          letterSpacing: '-0.035em',
          margin: '0 0 22px',
          maxWidth: 840,
        }}
      >
        {HEADLINE_WORDS.map((word, i) => (
          <span
            key={word.text + i}
            className="landing-word"
            style={{
              animationDelay: wordsVisible ? `${i * 65}ms` : '9999s',
              color: word.accent ? '#818CF8' : 'inherit',
              marginRight: i === HEADLINE_WORDS.length - 1 ? 0 : '0.24em',
            }}
          >
            {word.text}
          </span>
        ))}
      </h1>

      {/* Subcopy */}
      <p
        style={{
          fontSize: 'clamp(16px, 2vw, 18.5px)',
          color: 'var(--l-muted)',
          lineHeight: 1.65,
          maxWidth: 640,
          margin: '0 auto 34px',
          animation: 'landing-fade-up 0.65s cubic-bezier(0.16, 1, 0.3, 1) 260ms both',
        }}
      >
        Track crypto, US & Indian equities, mutual funds, and cash across every wallet in real time.
        Drop any brokerage screenshot and let our 4-tier AI pipeline extract and reconcile your holdings.
      </p>

      {/* Primary & Secondary CTAs */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: 46,
          animation: 'landing-fade-up 0.65s cubic-bezier(0.16, 1, 0.3, 1) 380ms both',
        }}
      >
        <button
          type="button"
          onClick={onOpenAuthModal}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '14px 30px',
            borderRadius: 13,
            background: '#6366F1',
            color: '#FFFFFF',
            border: 'none',
            fontSize: 15.5,
            fontWeight: 700,
            cursor: 'pointer',
            boxShadow: '0 10px 32px rgba(99, 102, 241, 0.42)',
            transition: 'transform 0.16s ease, box-shadow 0.16s ease, background 0.16s ease',
            fontFamily: 'inherit',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.background = '#5558E6';
            e.currentTarget.style.boxShadow = '0 14px 40px rgba(99, 102, 241, 0.55)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = '';
            e.currentTarget.style.background = '#6366F1';
            e.currentTarget.style.boxShadow = '0 10px 32px rgba(99, 102, 241, 0.42)';
          }}
        >
          Start Tracking Free
          <ArrowRight size={16} />
        </button>

        <button
          type="button"
          onClick={() => document.getElementById('feature-showcase')?.scrollIntoView({ behavior: 'smooth' })}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '14px 26px',
            borderRadius: 13,
            background: 'rgba(255, 255, 255, 0.04)',
            color: 'var(--l-text)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            fontSize: 15.5,
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'border-color 0.16s ease, background 0.16s ease',
            fontFamily: 'inherit',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)';
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
          }}
        >
          Explore Live Screens
        </button>
      </div>

      {/* Scroll-driven 3D Perspective Real App Stage */}
      <div ref={stageRef} className="landing-hero-stage-wrap">
        {/* Left Parallax Callout */}
        <div
          className="landing-hero-callout landing-hero-callout-left"
          style={{ transform: `translate3d(0, ${leftParallaxY}px, 0)` }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 6 }}>
            <Activity size={14} color="#10B981" />
            <span style={{ fontSize: 11.5, fontWeight: 700, color: '#10B981', letterSpacing: '0.02em' }}>
              Hourly Snapshots
            </span>
          </div>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: '#F4F5F8', marginBottom: 3 }}>
            Pinned Trade Markers
          </div>
          <div style={{ fontSize: 11.5, color: 'rgba(244,245,248,0.58)', lineHeight: 1.45 }}>
            Inspect buys, swaps, and P&L swings right on your net-worth curve.
          </div>
        </div>

        {/* Right Parallax Callout */}
        <div
          className="landing-hero-callout landing-hero-callout-right"
          style={{ transform: `translate3d(0, ${rightParallaxY}px, 0)` }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 6 }}>
            <Sparkles size={14} color="#A5B4FC" />
            <span style={{ fontSize: 11.5, fontWeight: 700, color: '#A5B4FC', letterSpacing: '0.02em' }}>
              4-Tier AI Extraction
            </span>
          </div>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: '#F4F5F8', marginBottom: 3 }}>
            Screenshot to Holdings
          </div>
          <div style={{ fontSize: 11.5, color: 'rgba(244,245,248,0.58)', lineHeight: 1.45 }}>
            Gemini Vision + Tesseract OCR + Groq/OpenRouter with live price mismatch checks.
          </div>
        </div>

        {/* Main 3D Window */}
        <div
          className="landing-screen-frame"
          style={{
            transform: `perspective(1400px) rotateX(${rotateX.toFixed(2)}deg) translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
            transformOrigin: 'center top',
            transition: reducedMotion ? 'none' : 'transform 0.08s linear',
            willChange: 'transform',
          }}
        >
          {/* Window Chrome with Live Theme Toggle */}
          <div className="landing-screen-chrome">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="landing-screen-dots">
                <span style={{ background: '#FF5F57' }} />
                <span style={{ background: '#FEBC2E' }} />
                <span style={{ background: '#28C840' }} />
              </div>
              <span className="landing-screen-title" style={{ fontSize: 12, color: 'var(--l-muted)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                Overview Cockpit · 70 Holdings · 9 Wallets
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {/* Dark / Light Screenshot Switcher */}
              <div
                role="group"
                aria-label="Preview application theme"
                style={{
                  display: 'inline-flex',
                  padding: 3,
                  borderRadius: 9,
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.09)',
                  gap: 2,
                }}
              >
                <button
                  type="button"
                  onClick={() => setHeroTheme('dark')}
                  aria-pressed={heroTheme === 'dark'}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    padding: '4px 10px',
                    borderRadius: 7,
                    border: 'none',
                    fontSize: 11.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    background: heroTheme === 'dark' ? '#6366F1' : 'transparent',
                    color: heroTheme === 'dark' ? '#FFFFFF' : 'rgba(244,245,248,0.6)',
                    transition: 'background 0.15s ease, color 0.15s ease',
                  }}
                >
                  <Moon size={12} />
                  Dark
                </button>
                <button
                  type="button"
                  onClick={() => setHeroTheme('light')}
                  aria-pressed={heroTheme === 'light'}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    padding: '4px 10px',
                    borderRadius: 7,
                    border: 'none',
                    fontSize: 11.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    background: heroTheme === 'light' ? '#F4F5F8' : 'transparent',
                    color: heroTheme === 'light' ? '#0E0E17' : 'rgba(244,245,248,0.6)',
                    transition: 'background 0.15s ease, color 0.15s ease',
                  }}
                >
                  <Sun size={12} />
                  Light
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenLightbox?.(currentLightboxIndex)}
                className="landing-expand-btn"
                title="Inspect full resolution"
                aria-label="Inspect full resolution"
              >
                <Maximize2 size={12} />
                <span className="landing-expand-label">Expand</span>
              </button>
            </div>
          </div>

          {/* Real Overview Screenshot (Dark / Light cross-fade) */}
          <div
            onClick={() => onOpenLightbox?.(currentLightboxIndex)}
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '1917 / 910',
              background: '#0B0B10',
              cursor: 'zoom-in',
              overflow: 'hidden',
            }}
          >
            <img
              src="/screenshots/overview-dark.png"
              alt="Portfolio Tracker Overview Dashboard in Dark Theme"
              width={1917}
              height={910}
              loading="eager"
              decoding="async"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: heroTheme === 'dark' ? 1 : 0,
                transition: 'opacity 0.35s ease',
              }}
            />
            <img
              src="/screenshots/overview-light.png"
              alt="Portfolio Tracker Overview Dashboard in Light Theme"
              width={1917}
              height={912}
              loading="eager"
              decoding="async"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: heroTheme === 'light' ? 1 : 0,
                transition: 'opacity 0.35s ease',
              }}
            />
          </div>
        </div>

        <p style={{ marginTop: 14, fontSize: 12.5, color: 'var(--l-caption)' }}>
          Actual application interface shown with live sample portfolio · Click screenshot to inspect full resolution
        </p>
      </div>
    </section>
  );
}
