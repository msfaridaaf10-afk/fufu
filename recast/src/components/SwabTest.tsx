import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { PotArt } from './Illustrations';
import { Button, Cite, CountUp, Label } from './ui';
import { EASE, prefersReducedMotion } from '../lib/motion';

const NEED = 1400; // px of rubbing before the result appears

/** ★ The Swab Test: the cursor becomes a swab; rubbing the pot makes lead bloom pink. */
export function SwabTest() {
  const area = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const rubbed = useRef(0);
  const [phase, setPhase] = useState<'idle' | 'swabbing' | 'done'>('idle');
  const [progress, setProgress] = useState(0);

  const ctx = () => canvas.current?.getContext('2d');

  const resize = () => {
    const c = canvas.current, a = area.current; if (!c || !a) return;
    const r = a.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio);
    c.width = r.width * dpr; c.height = r.height * dpr; ctx()?.scale(dpr, dpr);
  };
  useEffect(() => { resize(); addEventListener('resize', resize); return () => removeEventListener('resize', resize); }, []);
  useEffect(() => () => { delete document.documentElement.dataset.cursorMode; }, []);

  const bloom = (x: number, y: number, r = 26) => {
    const g = ctx(); if (!g) return;
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(255,46,136,.55)'); grad.addColorStop(1, 'rgba(255,46,136,0)');
    g.fillStyle = grad; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  };

  const add = (d: number) => {
    rubbed.current += d;
    const p = Math.min(1, rubbed.current / NEED);
    setProgress(p);
    if (p >= 1) finish();
  };

  const finish = () => {
    setPhase('done');
    delete document.documentElement.dataset.cursorMode;
  };

  const onMove = (e: React.PointerEvent) => {
    if (phase !== 'swabbing') return;
    const r = area.current!.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    if (e.pointerType !== 'mouse' && e.buttons === 0) { last.current = null; return; }
    if (last.current) {
      const d = Math.hypot(x - last.current.x, y - last.current.y);
      if (d > 0 && d < 120) { add(d); for (let i = 0; i < d; i += 8) bloom(last.current.x + (x - last.current.x) * (i / d), last.current.y + (y - last.current.y) * (i / d)); }
    }
    last.current = { x, y };
  };

  const start = () => {
    setPhase('swabbing');
    area.current?.focus();
  };

  /** Keyboard / no-pointer alternative: an automatic swab along a path. */
  const autoSwab = () => {
    setPhase('swabbing');
    const r = area.current!.getBoundingClientRect();
    const reduced = prefersReducedMotion();
    let t = 0; let px = r.width * 0.3, py = r.height * 0.55;
    const step = () => {
      t += reduced ? 0.25 : 0.035;
      const x = r.width * (0.5 + 0.28 * Math.sin(t * 3)), y = r.height * (0.58 + 0.12 * Math.sin(t * 7));
      const d = Math.hypot(x - px, y - py);
      for (let i = 0; i < d; i += 8) bloom(px + (x - px) * (i / d), py + (y - py) * (i / d));
      px = x; py = y; add(d * (reduced ? 4 : 1.4));
      if (rubbed.current < NEED) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const reset = () => {
    rubbed.current = 0; setProgress(0); last.current = null;
    const c = canvas.current; ctx()?.clearRect(0, 0, c!.width, c!.height);
    setPhase('idle');
  };

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div
          ref={area}
          tabIndex={phase === 'swabbing' ? 0 : -1}
          aria-label={phase === 'swabbing' ? 'Pot under test. Rub it with the swab, or press Enter to swab automatically.' : undefined}
          onKeyDown={e => { if (phase === 'swabbing' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); autoSwab(); } }}
          onPointerEnter={() => { if (phase === 'swabbing') document.documentElement.dataset.cursorMode = 'swab'; }}
          onPointerLeave={() => { delete document.documentElement.dataset.cursorMode; last.current = null; }}
          onPointerMove={onMove}
          onPointerDown={e => { if (phase === 'swabbing') { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); last.current = null; onMove(e); } }}
          onPointerUp={() => { last.current = null; }}
          className="relative mx-auto aspect-[4/3] w-full max-w-[720px] select-none rounded-[32px]"
          style={{ touchAction: phase === 'swabbing' ? 'none' : 'auto' }}
        >
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{ opacity: phase === 'done' ? 1 : 0.25 + progress * 0.5 }}
            style={{ background: `radial-gradient(closest-side, rgba(255,46,136,${phase === 'done' ? 0.4 : 0.12}), transparent 75%)` }}
          />
          <PotArt dark className="relative h-full w-full" state="plain" title="An everyday aluminium cooking pot" />
          {/* the pink bloom is painted here, masked to the pot body */}
          <canvas
            ref={canvas}
            className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen"
            style={{
              WebkitMaskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 180' preserveAspectRatio='xMidYMid meet'%3E%3Cpath d='M36 56 h168 l-10 92 a18 18 0 0 1 -18 16 H64 a18 18 0 0 1 -18 -16 z M28 48 h184 v12 h-184z' fill='black'/%3E%3C/svg%3E")`,
              maskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 180' preserveAspectRatio='xMidYMid meet'%3E%3Cpath d='M36 56 h168 l-10 92 a18 18 0 0 1 -18 16 H64 a18 18 0 0 1 -18 -16 z M28 48 h184 v12 h-184z' fill='black'/%3E%3C/svg%3E")`,
              WebkitMaskSize: '100% 100%', maskSize: '100% 100%',
            }}
          />
          <AnimatePresence>
            {phase === 'done' && (
              <motion.div className="pointer-events-none absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, ease: EASE }}>
                <PotArt dark className="h-full w-full" state="lead" title="" style={{ mixBlendMode: 'screen' }} />
              </motion.div>
            )}
          </AnimatePresence>

          {phase === 'idle' && (
            <div className="absolute inset-0 grid place-items-center">
              <div className="flex flex-col items-center gap-3">
                <Button onClick={start}>Test this pot</Button>
                <button className="text-sm text-aluminium text-link" onClick={autoSwab}>Or swab it for me</button>
              </div>
            </div>
          )}
          {phase === 'swabbing' && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 pb-2">
              <p className="mono text-xs text-aluminium" aria-live="polite">{progress < 0.05 ? 'Rub the pot with the swab' : `Testing… ${Math.round(progress * 100)}%`}</p>
              <div className="h-1 w-48 overflow-hidden rounded-full bg-steel"><div className="h-full bg-lead transition-[width]" style={{ width: `${progress * 100}%` }} /></div>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-5" aria-live="polite">
        <AnimatePresence mode="wait">
          {phase !== 'done' ? (
            <motion.div key="q" exit={{ opacity: 0, y: -10 }}>
              <p className="eyebrow text-aluminium">The swab test</p>
              <h2 className="display t-h1 mt-4">Would you know?</h2>
              <p className="lede text-aluminium mt-6 measure">This pot looks like the one in millions of kitchens. Lead has no colour, smell or taste. The only way to know is to test it.</p>
              <Label tone="neutral" className="mt-6">Simulation · how a swab test works</Label>
            </motion.div>
          ) : (
            <motion.div key="a" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}>
              <p className="eyebrow tx-lead">Result: lead detected</p>
              <p className="display text-[clamp(5rem,13vw,11rem)] leading-[.85] tx-lead mt-2" style={{ textShadow: '0 0 60px rgba(255,46,136,.45)' }}><CountUp to={77} suffix="%" mono={false} /></p>
              <p className="lede mt-4 measure">of household pots tested in a Ghana national study, 224 of 293, could leach dangerous lead into food.<Cite id={4} /></p>
              <p className="text-aluminium mt-4 text-[15px]">The pink is a simulation. A real swab changes colour when lead is present.</p>
              <button onClick={reset} className="mt-6 inline-flex items-center gap-2 text-aluminium hover:text-bone"><RotateCcw size={16} aria-hidden /> Test again</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
