import React, { useEffect, useState } from 'react';
import '../../styles/landing.css';
import AnimatedBackground from './AnimatedBackground';
import HeroSection from './HeroSection';
import FeatureShowcaseSection from './FeatureShowcaseSection';
import ExtractionPipelineSection from './ExtractionPipelineSection';
import DemoSection from './DemoSection';
import SocialProofSection from './SocialProofSection';
import FinalCTA from './FinalCTA';
import ScreenshotLightbox from './ScreenshotLightbox';
import { SCREENSHOT_CATALOG } from './screenshotsData';

export default function LandingPage({ onOpenAuthModal }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Scroll progress bar synced cleanly to window scroll
  useEffect(() => {
    let rafId = null;
    const updateProgress = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      document.documentElement.style.setProperty('--scroll-pct', `${pct}%`);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleOpenLightbox = (index) => {
    if (typeof index === 'number' && index >= 0 && index < SCREENSHOT_CATALOG.length) {
      setLightboxIndex(index);
    }
  };

  return (
    <div className="landing-root">
      {/* Scroll progress */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: 3,
          width: 'var(--scroll-pct, 0%)',
          background: 'linear-gradient(90deg, #6366F1, #818CF8, #10B981)',
          zIndex: 200,
          pointerEvents: 'none',
        }}
      />

      {/* Fixed animated background */}
      <AnimatedBackground />

      {/* Fixed top navbar */}
      <nav className="landing-nav" aria-label="Landing navigation">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 9,
              background: '#F4F5F8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 3,
                background: '#07070C',
                transform: 'rotate(45deg)',
              }}
            />
          </div>
          <span
            style={{
              fontSize: 17,
              fontWeight: 800,
              color: '#F4F5F8',
              letterSpacing: '-0.025em',
            }}
          >
            Portfolio
          </span>
        </div>

        <div className="landing-nav-links">
          <a href="#feature-showcase" className="landing-nav-link">Features</a>
          <a href="#ai-pipeline" className="landing-nav-link">AI Extraction</a>
          <a href="#screenshots-gallery" className="landing-nav-link">Screenshots</a>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={onOpenAuthModal}
            style={{
              padding: '8px 18px',
              borderRadius: 10,
              background: 'transparent',
              color: 'rgba(244,245,248,0.78)',
              border: '1px solid rgba(255,255,255,0.12)',
              fontSize: 13.5,
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'border-color 0.15s ease, color 0.15s ease',
              fontFamily: 'inherit',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.28)';
              e.currentTarget.style.color = '#FFFFFF';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
              e.currentTarget.style.color = 'rgba(244,245,248,0.78)';
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={onOpenAuthModal}
            style={{
              padding: '8px 18px',
              borderRadius: 10,
              background: '#6366F1',
              color: '#FFFFFF',
              border: 'none',
              fontSize: 13.5,
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease',
              fontFamily: 'inherit',
              boxShadow: '0 4px 18px rgba(99,102,241,0.38)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.background = '#5558E6';
              e.currentTarget.style.boxShadow = '0 6px 24px rgba(99,102,241,0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = '';
              e.currentTarget.style.background = '#6366F1';
              e.currentTarget.style.boxShadow = '0 4px 18px rgba(99,102,241,0.38)';
            }}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Page sections */}
      <main>
        <HeroSection onOpenAuthModal={onOpenAuthModal} onOpenLightbox={handleOpenLightbox} />
        <FeatureShowcaseSection onOpenLightbox={handleOpenLightbox} />
        <ExtractionPipelineSection onOpenLightbox={handleOpenLightbox} />
        <DemoSection onOpenLightbox={handleOpenLightbox} />
        <SocialProofSection />
        <FinalCTA onOpenAuthModal={onOpenAuthModal} />
      </main>

      {/* Footer */}
      <footer
        style={{
          background: '#05050A',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          padding: '28px 24px',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <p style={{ fontSize: 13, color: 'rgba(244,245,248,0.42)', margin: 0 }}>
          © {new Date().getFullYear()} Portfolio Tracker. Multi-asset wealth tracking with AI extraction.
        </p>
      </footer>

      {/* Interactive Full-Resolution Lightbox */}
      <ScreenshotLightbox
        items={SCREENSHOT_CATALOG}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
