import { useState, useEffect } from 'react';

/**
 * Reactively tracks the user's prefers-reduced-motion media query.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Computes a normalized 0..1 scroll progress as `targetRef` travels through
 * the viewport. Throttled to animation frames via requestAnimationFrame.
 *
 * @param {React.RefObject<HTMLElement>} targetRef
 * @param {{ startOffset?: number, endOffset?: number, settledValue?: number }} options
 *   - startOffset: fraction of viewport height where progress = 0 (default 0.9)
 *   - endOffset: fraction of viewport height where progress = 1 (default 0.15)
 *   - settledValue: static progress returned when prefers-reduced-motion is enabled
 */
export function useElementScrollProgress(
  targetRef,
  { startOffset = 0.9, endOffset = 0.15, settledValue = 1 } = {}
) {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(reducedMotion ? settledValue : 0);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(settledValue);
      return undefined;
    }

    let rafId = null;

    const measure = () => {
      rafId = null;
      const el = targetRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const startY = vh * startOffset;
      const endY = vh * endOffset;
      const span = startY - endY;
      if (span <= 0) return;

      const raw = (startY - rect.top) / span;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress((prev) => (Math.abs(prev - clamped) > 0.002 ? clamped : prev));
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [targetRef, startOffset, endOffset, settledValue, reducedMotion]);

  return progress;
}
