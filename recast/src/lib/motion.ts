import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const EASE = [0.16, 1, 0.3, 1] as const;

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReducedMotion() {
  const [r, setR] = useState(prefersReducedMotion);
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setR(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return r;
}

/** Rough check for devices that should get the static fallback instead of WebGL. */
export function canRun3D() {
  if (typeof window === 'undefined') return false;
  if (prefersReducedMotion()) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if ((nav.deviceMemory ?? 8) < 2) return false;
  if ((nav.hardwareConcurrency ?? 8) < 3) return false;
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

export function use3D() {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(canRun3D()), []);
  return ok;
}

let lenis: Lenis | null = null;
export function startLenis() {
  if (lenis || prefersReducedMotion()) return lenis;
  lenis = new Lenis({ duration: 1.15, easing: t => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}
export function getLenis() { return lenis; }
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
}

/** Scroll progress (0..1) of an element through the viewport, written into a ref-like setter. */
export function useScrollProgress(
  ref: React.RefObject<HTMLElement | null>,
  opts: { start?: string; end?: string } = {},
) {
  const [p, setP] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: opts.start ?? 'top top',
      end: opts.end ?? 'bottom bottom',
      onUpdate: s => setP(s.progress),
    });
    return () => st.kill();
  }, [ref, opts.start, opts.end]);
  return p;
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** Map p from [a,b] to [0,1]. */
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
