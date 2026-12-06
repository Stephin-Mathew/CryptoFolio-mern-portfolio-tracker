import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function ScreenshotLightbox({ items = [], activeIndex, onClose, onSelectIndex }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onSelectIndex((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  if (!isOpen || !activeItem) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
      onClick={onClose}
      className="landing-lightbox-backdrop"
    >
      <div
        className="landing-lightbox-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="landing-lightbox-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <span
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                background: 'rgba(99,102,241,0.16)',
                color: '#A5B4FC',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Maximize2 size={14} />
            </span>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#F4F5F8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {activeItem.title}
              </div>
              {activeItem.caption && (
                <div style={{ fontSize: 12, color: 'rgba(244,245,248,0.6)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {activeItem.caption}
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 12, color: 'rgba(244,245,248,0.5)', fontVariantNumeric: 'tabular-nums', marginRight: 6 }}>
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
              aria-label="Previous screenshot"
              className="landing-lightbox-icon-btn"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
              aria-label="Next screenshot"
              className="landing-lightbox-icon-btn"
            >
              <ChevronRight size={18} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="landing-lightbox-icon-btn"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Full-resolution image */}
        <div className="landing-lightbox-stage">
          <img
            src={activeItem.src}
            alt={activeItem.title}
            style={{
              maxWidth: '100%',
              maxHeight: 'calc(86vh - 140px)',
              width: 'auto',
              height: 'auto',
              borderRadius: 12,
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 24px 72px rgba(0,0,0,0.6)',
              display: 'block',
            }}
          />
        </div>

        {/* Thumbnail strip */}
        <div className="landing-lightbox-thumbs">
          {items.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => onSelectIndex(idx)}
                className={`landing-lightbox-thumb${active ? ' active' : ''}`}
                title={item.title}
              >
                <img src={item.src} alt="" loading="lazy" />
                <span>{item.shortLabel || item.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
