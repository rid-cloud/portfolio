import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

let lenis: Lenis | null = null;

/** Boots Lenis and syncs it with GSAP's ticker. Returns a cleanup function (StrictMode-safe). */
export function initScroll(): () => void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return () => undefined;

  const instance = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });
  lenis = instance;
  instance.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => instance.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    instance.destroy();
    if (lenis === instance) lenis = null;
  };
}

export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();

/**
 * Scroll to an anchor wrapper. Anchors sit OUTSIDE pin-spacers, so their document offset already
 * includes every pinned hero/about spacer — no overshoot, no manual end-values.
 */
export function scrollToAnchor(id: 'top' | 'about' | 'projects' | 'contact'): void {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  let y = 0;
  if (id !== 'top') {
    const el = document.getElementById(id);
    if (!el) return;
    y = el.getBoundingClientRect().top + window.scrollY;
  }
  y = Math.max(0, Math.min(y, max));
  if (lenis) {
    lenis.scrollTo(y, { duration: 1.7, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
  } else {
    window.scrollTo({ top: y, behavior: 'auto' });
  }
}
