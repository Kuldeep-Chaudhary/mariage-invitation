import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Shared silky-smooth Lenis scrolling hook used across all 4 wedding versions.
 * Automatically locks scrolling while the cover envelope/curtain is closed
 * and respects `prefers-reduced-motion`.
 */
export function useLenisScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
      return;
    }

    document.body.style.overflow = '';
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [enabled]);
}
