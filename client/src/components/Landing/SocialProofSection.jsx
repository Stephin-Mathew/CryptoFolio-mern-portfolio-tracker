import React, { useState } from 'react';
import {
  Coins,
  TrendingUp,
  Landmark,
  Wallet,
  Shield,
  Globe,
  Cpu,
  Database,
  Layers,
  Zap,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const CURRENCY_PREVIEWS = [
  {
    code: 'USD',
    symbol: '$',
    total: '$45,219.98',
    change: '+$84.67 (+0.19%)',
    note: 'Live forex & CoinMarketCap USD valuation',
    accent: '#10B981',
  },
  {
    code: 'INR',
    symbol: '₹',
    total: '₹43.28 L',
    change: '+₹8,103 (+0.19%)',
    note: 'Indian Lakhs & Crores notation + live USD/INR feed',
    accent: '#F59E0B',
  },
  {
    code: 'BTC',
    symbol: '₿',
    total: '₿0.4769',
    change: '+0.0009 BTC (+0.19%)',
    note: 'Measure your entire multi-asset stack in satoshis',
    accent: '#F7931A',
  },
  {
    code: 'HYPE',
    symbol: 'H',
    total: '763.1 HYPE',
    change: '+1.43 HYPE (+0.19%)',
    note: 'Native Hyperliquid denominator across all pages',
    accent: '#06B6D4',
  },
];

const CAPABILITIES = [
  { value: '4 Tiers', label: 'Resilient AI + OCR Pipeline' },
  { value: '4 Assets', label: 'Crypto · Stocks · Funds · Cash' },
  { value: '5-Min', label: 'Background Quote Caching' },
  { value: 'Hourly', label: 'Automated Net-Worth Snapshots' },
];

const PLATFORMS_ROW_A = [
  { name: 'Binance', icon: Coins, color: '#F3BA2F' },
  { name: 'Coinbase', icon: Wallet, color: '#3B82F6' },
  { name: 'Ledger Vault', icon: Shield, color: '#818CF8' },
  { name: 'MetaMask', icon: Layers, color: '#F97316' },
  { name: 'Zerodha Kite', icon: TrendingUp, color: '#10B981' },
  { name: 'Groww', icon: Landmark, color: '#22C55E' },
];

const PLATFORMS_ROW_B = [
  { name: 'Interactive Brokers', icon: Globe, color: '#60A5FA' },
  { name: 'Robinhood', icon: Zap, color: '#34D399' },
  { name: 'Yahoo Finance (.NS/.BO)', icon: Database, color: '#A78BFA' },
  { name: 'CoinMarketCap DNS-Bypass', icon: Cpu, color: '#F59E0B' },
  { name: 'AMFI mfapi.in NAVs', icon: Landmark, color: '#38BDF8' },
  { name: 'Custom Wallets', icon: Wallet, color: '#A5B4FC' },
];

export default function SocialProofSection() {
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const activeCurrency = CURRENCY_PREVIEWS.find((c) => c.code === selectedCurrency) || CURRENCY_PREVIEWS[0];

  const rowA = [...PLATFORMS_ROW_A, ...PLATFORMS_ROW_A];
  const rowB = [...PLATFORMS_ROW_B, ...PLATFORMS_ROW_B];

  return (
    <section
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '100px 0 90px',
      }}
    >
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 24px' }}>
        {/* Interactive Multi-Currency Denominator Switcher */}
        <ScrollReveal>
          <div
            style={{
              background: 'var(--l-surface)',
              border: '1px solid var(--l-border)',
              borderRadius: 22,
              padding: '32px 28px',
              marginBottom: 40,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div style={{ maxWidth: 460 }}>
              <h2
                style={{
                  fontSize: 'clamp(24px, 3.2vw, 34px)',
                  fontWeight: 800,
                  color: 'var(--l-text)',
                  letterSpacing: '-0.03em',
                  margin: '0 0 10px',
                }}
              >
                Switch your entire portfolio denominator in one click
              </h2>
              <p style={{ fontSize: 14.5, color: 'var(--l-muted)', lineHeight: 1.6, margin: 0 }}>
                Every KPI tile, Recharts curve, holdings row, and analytics card re-values instantly across USD, INR, BTC, and HYPE.
              </p>
            </div>

            <div style={{ flex: '1 1 320px', maxWidth: 460 }}>
              <div
                role="group"
                aria-label="Preview portfolio currency"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: 6,
                  padding: 5,
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--l-border)',
                  marginBottom: 14,
                }}
              >
                {CURRENCY_PREVIEWS.map((c) => {
                  const active = c.code === selectedCurrency;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setSelectedCurrency(c.code)}
                      aria-pressed={active}
                      style={{
                        padding: '8px 10px',
                        borderRadius: 8,
                        border: 'none',
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        fontSize: 13,
                        fontWeight: 700,
                        background: active ? '#6366F1' : 'transparent',
                        color: active ? '#FFFFFF' : 'var(--l-muted)',
                        transition: 'background 0.15s ease, color 0.15s ease',
                      }}
                    >
                      {c.code}
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  background: '#090910',
                  border: '1px solid rgba(255,255,255,0.09)',
                  borderRadius: 14,
                  padding: '18px 20px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                  <div style={{ fontSize: 'clamp(26px, 4vw, 34px)', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.03em' }}>
                    {activeCurrency.total}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: activeCurrency.accent }}>
                    {activeCurrency.change}
                  </div>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--l-caption)', marginTop: 6 }}>
                  {activeCurrency.note}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 4-column Capability Strip */}
        <div
          className="landing-stats-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            borderRadius: 18,
            background: 'var(--l-surface)',
            border: '1px solid var(--l-border)',
            overflow: 'hidden',
            marginBottom: 60,
          }}
        >
          {CAPABILITIES.map((cap, i) => (
            <ScrollReveal key={cap.value} delay={i * 80}>
              <div
                style={{
                  textAlign: 'center',
                  padding: '26px 16px',
                  borderRight: i < CAPABILITIES.length - 1 ? '1px solid var(--l-border)' : 'none',
                }}
              >
                <div
                  style={{
                    fontSize: 'clamp(24px, 3.2vw, 34px)',
                    fontWeight: 800,
                    color: '#A5B4FC',
                    letterSpacing: '-0.03em',
                    marginBottom: 6,
                  }}
                >
                  {cap.value}
                </div>
                <div style={{ fontSize: 13, color: 'var(--l-muted)', fontWeight: 500 }}>
                  {cap.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Dual-Direction Platform & Data Source Marquee */}
      <div>
        <div style={{ textAlign: 'center', marginBottom: 24, padding: '0 24px' }}>
          <p style={{ fontSize: 13, color: 'var(--l-caption)', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600, margin: 0 }}>
            Built for global exchanges, Indian brokerages & live market feeds
          </p>
        </div>

        <div className="landing-marquee-wrap" style={{ marginBottom: 10 }}>
          <div className="landing-marquee-track-left">
            {rowA.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.name}-a-${i}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 9,
                    padding: '10px 18px',
                    borderRadius: 12,
                    background: 'var(--l-surface)',
                    border: '1px solid var(--l-border)',
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: 'var(--l-text)',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={15} color={item.color} />
                  {item.name}
                </div>
              );
            })}
          </div>
        </div>

        <div className="landing-marquee-wrap">
          <div className="landing-marquee-track-right">
            {rowB.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.name}-b-${i}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 9,
                    padding: '10px 18px',
                    borderRadius: 12,
                    background: 'var(--l-surface)',
                    border: '1px solid var(--l-border)',
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: 'var(--l-text)',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={15} color={item.color} />
                  {item.name}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
