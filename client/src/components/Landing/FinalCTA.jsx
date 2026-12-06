import React from 'react';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function FinalCTA({ onOpenAuthModal }) {
  return (
    <section
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '130px 24px 140px',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Radial focal glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(99,102,241,0.14) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Concentric rings */}
      {[560, 860, 1160].map((size, i) => (
        <div
          key={size}
          style={{
            position: 'absolute',
            width: size,
            height: size,
            borderRadius: '50%',
            border: `1px solid rgba(99,102,241,${0.14 - i * 0.045})`,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }}
        />
      ))}

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 680, margin: '0 auto' }}>
        <ScrollReveal>
          <h2
            style={{
              fontSize: 'clamp(36px, 5.8vw, 66px)',
              fontWeight: 800,
              color: 'var(--l-text)',
              letterSpacing: '-0.035em',
              lineHeight: 1.06,
              margin: '0 0 20px',
            }}
          >
            Your entire portfolio.{' '}
            <span style={{ color: '#818CF8' }}>One cockpit.</span>
          </h2>

          <p
            style={{
              fontSize: 17.5,
              color: 'var(--l-muted)',
              maxWidth: 480,
              margin: '0 auto 38px',
              lineHeight: 1.65,
            }}
          >
            Import your first wallet from a screenshot in 30 seconds — no spreadsheets or manual copy-pasting.
          </p>

          <button
            type="button"
            onClick={onOpenAuthModal}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '17px 40px',
              borderRadius: 15,
              background: '#6366F1',
              color: '#FFFFFF',
              border: 'none',
              fontSize: 17,
              fontWeight: 700,
              cursor: 'pointer',
              animation: 'landing-pulse-glow 2.8s ease-in-out infinite',
              transition: 'transform 0.16s ease, background 0.16s ease',
              fontFamily: 'inherit',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px) scale(1.015)';
              e.currentTarget.style.background = '#5558E6';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = '';
              e.currentTarget.style.background = '#6366F1';
            }}
          >
            Get Started Free
            <ArrowRight size={18} />
          </button>

          <p style={{ marginTop: 18, fontSize: 13, color: 'var(--l-caption)' }}>
            Clerk secured · Multi-wallet · Crypto, Equities, Mutual Funds & Cash
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
