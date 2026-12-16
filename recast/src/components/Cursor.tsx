import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

/** Desktop-only glowing dot. Grows over interactive elements; becomes a swab when
 *  <html data-cursor-mode="swab">. */
export function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [mode, setMode] = useState<'dot' | 'swab'>('dot');
  const [down, setDown] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add('has-cursor');
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf = 0, shown = false;
    const reduced = prefersReducedMotion();
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      if (!shown && el.current) { el.current.style.opacity = '1'; shown = true; cx = x; cy = y; }
      const t = e.target as HTMLElement;
      setHover(!!t.closest?.('a, button, [role="button"], [data-cursor="hover"], label, summary, input[type="range"]'));
    };
    const loop = () => {
      const k = reduced ? 1 : 0.22;
      cx += (x - cx) * k; cy += (y - cy) * k;
      if (el.current) el.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const leave = () => { if (el.current) el.current.style.opacity = '0'; shown = false; };
    const mo = new MutationObserver(() => setMode(document.documentElement.dataset.cursorMode === 'swab' ? 'swab' : 'dot'));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-cursor-mode'] });
    const d = () => setDown(true), u = () => setDown(false);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', d); window.addEventListener('pointerup', u);
    document.addEventListener('mouseleave', leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf); mo.disconnect();
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', d); window.removeEventListener('pointerup', u);
      document.removeEventListener('mouseleave', leave);
      document.documentElement.classList.remove('has-cursor');
    };
  }, []);

  if (!enabled) return null;
  return (
    <div ref={el} className="cursor-dot" style={{ opacity: 0, transition: 'opacity .3s' }} aria-hidden>
      {mode === 'swab' ? (
        <svg width="64" height="64" viewBox="0 0 64 64" style={{ transform: `translate(-10px,-54px) rotate(${down ? -8 : 0}deg)`, transition: 'transform .2s', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,.4))' }}>
          <rect x="18" y="12" width="5" height="46" rx="2.5" transform="rotate(35 20 35)" fill="#ECE8E1" />
          <ellipse cx="10" cy="56" rx="7" ry="9" transform="rotate(35 10 56)" fill="#fff" />
          <ellipse cx="10" cy="56" rx="7" ry="9" transform="rotate(35 10 56)" fill="#FF2E88" opacity={down ? 0.55 : 0.12} style={{ transition: 'opacity .6s' }} />
        </svg>
      ) : (
        <span style={{
          display: 'block', width: 14, height: 14, borderRadius: 99, marginLeft: -7, marginTop: -7,
          background: '#FF6A1A', boxShadow: '0 0 18px 4px rgba(255,106,26,.55)',
          transform: `scale(${hover ? 3 : down ? 0.7 : 1})`, opacity: hover ? 0.45 : 1,
          transition: 'transform .45s cubic-bezier(.16,1,.3,1), opacity .3s',
        }} />
      )}
    </div>
  );
}
