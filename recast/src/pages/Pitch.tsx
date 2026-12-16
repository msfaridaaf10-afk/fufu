import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize, Pause, Play, RotateCcw, X } from 'lucide-react';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { GlobeStage, PotStage } from '../components/Stage3D';
import { FOOTNOTE, VISION } from '../components/Footer';
import { Logo } from '../components/Logo';
import { LOOP } from '../components/Loop';
import { ONE_SENTENCE } from './About';
import { ASSUMPTIONS, TARGETS } from '../data/demo';
import { DOCUMENTED, GHANA } from '../data/geo';
import { EASE, prefersReducedMotion } from '../lib/motion';
import type { DotState } from '../three/Globe';

const CANVAS = ['', 'Problem', 'Customers', 'Solution', 'Unique Value', 'How It Will Work', 'Money Model', 'Impact', 'Risks & Next Steps'];
const TOTAL = 180;

type Slide = { start: number; end: number; section: string; badges: number[]; render: (t: number) => ReactNode };

const fmt = (s: number) => { const v = Math.max(0, Math.ceil(s)); return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`; };
const src = (ids: number[]) => <span className="mono text-[0.55em] align-super text-molten ml-1">[{ids.join('][')}]</span>;

function Big({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`display text-[clamp(2.4rem,6.2vw,6rem)] leading-[.92] ${className}`}>{children}</h2>;
}
function Stagger({ children, i = 0 }: { children: ReactNode; i?: number }) {
  return <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.12, duration: 0.8, ease: EASE }}>{children}</motion.div>;
}

function ImpactGlobe() {
  const states = useRef<Record<string, DotState>>(Object.fromEntries(DOCUMENTED.map(id => [id, id === GHANA ? 'home' : 'lead'])));
  useEffect(() => {
    const ids = [GHANA, ...DOCUMENTED.filter(i => i !== GHANA)];
    const timers = ids.map((id, i) => setTimeout(() => { states.current = { ...states.current, [id]: 'safe' }; }, 400 + i * 450));
    return () => timers.forEach(clearTimeout);
  }, []);
  return <GlobeStage states={states} spin className="aspect-square w-full max-w-[min(520px,60svh)]" title="Globe: pink countries turning green over three seconds." />;
}

function Closing() {
  const progress = useRef(0.36);
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const t0 = performance.now(); let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / (reduced ? 100 : 8000));
      progress.current = 0.36 + k * 0.34;
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const lines = ['Lead has no smell, no taste, no colour.', 'That’s why it has gone unsolved.', 'RECAST makes it visible, and makes removing it pay for itself.', 'Starting in Ghana. Built for the world.'];
  return (
    <div className="absolute inset-0 bg-black">
      <PotStage progress={progress} variant="closing" className="absolute inset-x-0 top-0 h-[58%]" />
      <div className="absolute inset-x-0 bottom-[8%] px-6 text-center">
        {lines.map((l, i) => (
          <motion.p key={i} className="text-[clamp(1.1rem,2.2vw,1.9rem)] font-medium text-bone" initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.3 + i * 1.6, duration: 0.9, ease: EASE }}>{l}</motion.p>
        ))}
        <motion.p className="display mt-4 text-[clamp(2.6rem,7vw,6rem)] text-molten-grad" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + 4 * 1.6, duration: 1, ease: EASE }}>Pot for pot. Lead out.</motion.p>
      </div>
    </div>
  );
}

const A = ASSUMPTIONS;
const per1000 = { kg: 1000 * A.kgPerPot, rev: 1000 * A.marginPerPot + 1000 * A.kgPerPot * (A.scrapMarginPerKg + A.resultsPayPerKg) };

const SLIDES: Slide[] = [
  {
    start: 0, end: 30, section: 'The Problem and Customer', badges: [1, 2], render: () => (
      <div className="grid w-full items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Stagger><p className="eyebrow text-lead">The problem</p></Stagger>
          <Stagger i={1}><Big className="mt-4">The most dangerous thing in millions of kitchens looks completely normal.</Big></Stagger>
          <Stagger i={2}><p className="mt-6 text-[clamp(1rem,1.6vw,1.35rem)] text-aluminium max-w-[46ch]">Aluminium pots cast from scrap leach lead into food. Up to 800 million children have elevated blood lead.{src([1])}</p></Stagger>
        </div>
        <div className="lg:col-span-5">
          <Stagger i={2}><p className="display text-[clamp(6rem,16vw,14rem)] leading-none text-lead" style={{ textShadow: '0 0 80px rgba(255,46,136,.4)' }}>77%</p></Stagger>
          <Stagger i={3}><p className="text-[clamp(1rem,1.5vw,1.3rem)]">of household pots tested in Ghana could leach dangerous lead.{src([4])}</p></Stagger>
          <Stagger i={4}><p className="mt-6 eyebrow text-aluminium">Customers</p><p className="mt-2 text-[clamp(1rem,1.4vw,1.2rem)]">Families and school kitchens in Kumasi. Local pot makers. Companies that buy the recovered metal. Results-based funders.</p></Stagger>
        </div>
      </div>
    ),
  },
  {
    start: 30, end: 60, section: 'Solution and Innovation', badges: [3, 4], render: () => (
      <div className="grid w-full items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Stagger><p className="eyebrow text-molten">The solution</p></Stagger>
          <Stagger i={1}><Big className="mt-4">A metal exchange. Pot for pot.</Big></Stagger>
          <Stagger i={2}><p className="mt-6 text-[clamp(1rem,1.5vw,1.3rem)] text-aluminium">Free test. The poisoned pot is part-payment for a certified one. Its metal goes to formal smelters and becomes car parts, never food. Clean ingot goes back to local makers.</p></Stagger>
          <Stagger i={3}><p className="mt-6 rounded-2xl border border-molten/40 bg-molten/10 p-4 text-[clamp(.95rem,1.3vw,1.15rem)]"><b>Innovation:</b> pot swaps have been tried by agencies and NGOs.{src([17])} RECAST is built to be the first <b>self-sustaining</b> business model for them.</p></Stagger>
        </div>
        <ol className="lg:col-span-7 grid gap-2.5">
          {LOOP.map((s, i) => (
            <motion.li key={s.title} className="flex items-center gap-4 rounded-2xl border border-steel bg-graphite/70 px-4 py-2.5" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease: EASE }}>
              <span className="grid size-8 shrink-0 place-items-center rounded-full mono text-sm font-bold text-obsidian" style={{ background: s.color }}>{i + 1}</span>
              <span className="text-[clamp(.95rem,1.35vw,1.2rem)]">{s.title}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    ),
  },
  {
    start: 60, end: 90, section: 'Market and Marketing', badges: [2, 4], render: () => (
      <div className="flex w-full flex-col">
        <Stagger><p className="eyebrow text-molten">Market & marketing</p></Stagger>
        <Stagger i={1}><Big className="mt-4">The only option that is safe, affordable and lasts.</Big></Stagger>
        <div className="mt-8 grid gap-3 md:grid-cols-4">
          {[
            { t: 'Imported stainless steel', pro: 'Safe', con: 'Expensive', hi: false },
            { t: 'Untested artisanal pots', pro: 'Cheap', con: 'Toxic', hi: false },
            { t: 'Charity swap programmes', pro: 'Effective', con: 'Stop when grants end', hi: false },
            { t: 'RECAST', pro: 'Safe · affordable via trade-in · keeps local jobs', con: 'Self-sustaining', hi: true },
          ].map((c, i) => (
            <motion.div key={c.t} className={`rounded-[20px] p-5 ${c.hi ? 'bg-molten text-ink' : 'border border-steel bg-graphite'}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.15, duration: 0.7, ease: EASE }}>
              <p className={`display text-[clamp(1.2rem,2vw,1.8rem)] leading-tight ${c.hi ? '' : ''}`}>{c.t}</p>
              <p className="mt-3 text-[clamp(.9rem,1.2vw,1.05rem)]">{c.hi ? '✓ ' : '+ '}{c.pro}</p>
              <p className={`mt-1 text-[clamp(.9rem,1.2vw,1.05rem)] ${c.hi ? 'font-semibold' : 'text-aluminium'}`}>{c.hi ? '✓ ' : '− '}{c.con}</p>
            </motion.div>
          ))}
        </div>
        <Stagger i={6}><p className="mt-6 text-[clamp(.95rem,1.3vw,1.15rem)] text-aluminium">Marketing to families: free swab tests at market stalls and schools. The test is the advert: people see the lead. Marketing to companies: buying our recovered metal is a sustainability story they can put in their own ads and reports.</p></Stagger>
      </div>
    ),
  },
  {
    start: 90, end: 120, section: 'Operations, People and Technology', badges: [5], render: () => (
      <div className="flex w-full flex-col">
        <Stagger><p className="eyebrow text-molten">Operations · people · technology</p></Stagger>
        <Stagger i={1}><Big className="mt-4">Start in Suame Magazine. Track every kilo.</Big></Stagger>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { h: 'Operations', b: 'Exchange stalls in Kumasi’s Suame Magazine, an artisan district with an estimated 200,000 workers.', c: [11] },
            { h: 'People', b: 'Local stall staff and testers. Pilot targets: 3 partner pot-maker workshops and 50 school kitchens.', c: [] },
            { h: 'Technology', b: 'Instant swabs + handheld XRF. The RECAST app and registry: QR pot codes, test results, kg removed, smelter chain of custody.', c: [] },
          ].map((x, i) => (
            <motion.div key={x.h} className="rounded-[20px] border border-steel bg-graphite p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.15, duration: 0.7, ease: EASE }}>
              <p className="display text-[clamp(1.3rem,2vw,1.9rem)]">{x.h}</p>
              <p className="mt-3 text-[clamp(.95rem,1.3vw,1.15rem)] text-aluminium">{x.b}{x.c.length ? src(x.c) : null}</p>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    start: 120, end: 155, section: 'Financial Model', badges: [6], render: () => (
      <div className="grid w-full items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Stagger><p className="eyebrow text-molten">Financial model</p></Stagger>
          <Stagger i={1}><Big className="mt-4">Removing lead pays for itself.</Big></Stagger>
          <ul className="mt-6 space-y-2.5 text-[clamp(.95rem,1.35vw,1.2rem)]">
            {['Recovered metal sold to formal smelters and companies', 'Clean ingot sales to pot makers', 'Bulk certified pots for institutions', 'Results-based funder payments per verified kg'].map((t, i) => (
              <motion.li key={t} className="flex gap-3" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.12 }}><span className="mono text-molten">0{i + 1}</span>{t}</motion.li>
            ))}
          </ul>
          <Stagger i={5}><p className="mt-6 rounded-2xl border border-certified/40 bg-certified/10 p-4 text-[clamp(.9rem,1.25vw,1.1rem)]"><b>Why companies buy:</b> traceable, recycled metal helps them meet sustainability goals, and “we help take lead out of kitchens” is a story they can market.</p></Stagger>
          <Stagger i={6}><p className="mt-4 text-[clamp(.9rem,1.2vw,1.05rem)] text-aluminium">Costs: test kits & XRF, stall staff, clean ingot, transport, certification. Funding pool: an initial US$150M for lead mitigation through 2030.{src([9])}</p></Stagger>
        </div>
        <div className="lg:col-span-6"><Stagger i={2}>
          <div className="rounded-[24px] border border-steel bg-graphite p-8">
            <p className="mono text-xs text-aluminium">ILLUSTRATIVE · PER 1,000 POTS SWAPPED</p>
            <p className="display mt-3 text-[clamp(3rem,7vw,6rem)] leading-none text-molten-grad">US${per1000.rev.toLocaleString()}</p>
            <p className="mt-2 text-aluminium">estimated revenue · {per1000.kg.toLocaleString()} kg of leaded metal removed</p>
            <div className="mt-6 grid grid-cols-2 gap-3 mono text-sm">
              <span>US${A.marginPerPot.toFixed(2)} / pot margin</span><span>{A.kgPerPot} kg / pot</span>
              <span>US${A.scrapMarginPerKg.toFixed(2)} / kg scrap</span><span>US${A.resultsPayPerKg.toFixed(2)} / kg results pay</span>
            </div>
            <p className="mono mt-5 text-[11px] text-molten">PILOT ASSUMPTIONS — TO BE VALIDATED · NOT A FORECAST</p>
          </div>
        </Stagger></div>
      </div>
    ),
  },
  {
    start: 155, end: 161, section: 'Impact', badges: [7], render: () => (
      <div className="grid w-full items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6 order-2 lg:order-1">
          <Stagger><p className="eyebrow text-certified">Impact</p></Stagger>
          <Stagger i={1}><Big className="mt-4">Ghana is the proof. <span className="text-molten-grad">The world is the mission.</span></Big></Stagger>
          <Stagger i={2}><p className="mt-6 mono text-[clamp(.85rem,1.1vw,1rem)] text-aluminium">PILOT TARGETS: {TARGETS.map(t => `${t.value.toLocaleString()}${t.suffix} ${t.label.toLowerCase()}`).join(' · ')}</p></Stagger>
        </div>
        <div className="lg:col-span-6 order-1 lg:order-2 grid place-items-center"><ImpactGlobe /></div>
      </div>
    ),
  },
  {
    start: 161, end: 170, section: 'Risks & Next Steps', badges: [8], render: () => (
      <div className="flex w-full flex-col">
        <Stagger><p className="eyebrow text-molten">Risks & next steps</p></Stagger>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {[
            ['Invisible danger', 'Live swab test: people see the lead.'],
            ['Cheap untested pots', 'Start with schools and makers who must meet the standard.'],
            ['Thin margins', 'Results-based funder payments.'],
            ['Metal leaking back', 'Tracked chain of custody, formal smelters only.'],
          ].map(([r, m], i) => (
            <motion.div key={r} className="rounded-[20px] border border-steel bg-graphite p-5" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.1 }}>
              <p className="text-lead text-[clamp(1rem,1.5vw,1.3rem)] font-semibold">{r}</p>
              <p className="mt-1 text-[clamp(1rem,1.5vw,1.3rem)]">→ {m}</p>
            </motion.div>
          ))}
        </div>
        <Stagger i={5}><p className="mt-6 eyebrow text-certified">Next steps</p>
          <p className="mt-2 text-[clamp(1rem,1.4vw,1.2rem)]">Validate costs with Suame pot makers · test pots with one Kumasi school · sign the first company buyer for recovered metal.</p></Stagger>
      </div>
    ),
  },
  { start: 170, end: 180, section: 'Closing Statement', badges: [], render: () => <Closing /> },
];

export default function Pitch() {
  usePageWorld('dark');
  const [started, setStarted] = useState(false);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const last = useRef<number | null>(null);
  const ended = elapsed >= TOTAL;
  const idx = Math.min(SLIDES.length - 1, SLIDES.findIndex(s => elapsed < s.end) === -1 ? SLIDES.length - 1 : SLIDES.findIndex(s => elapsed < s.end));
  const slide = SLIDES[idx];

  useEffect(() => {
    if (!running) { last.current = null; return; }
    let raf = 0;
    const tick = (t: number) => {
      const dt = last.current == null ? 0 : (t - last.current) / 1000;
      last.current = t;
      if (dt > 0) setElapsed(e => Math.min(TOTAL, e + dt));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);
  useEffect(() => { if (ended) setRunning(false); }, [ended]);

  const go = useCallback((d: number) => {
    setStarted(true);
    setElapsed(e => {
      const i = Math.min(SLIDES.length - 1, Math.max(0, SLIDES.findIndex(s => e < s.end) === -1 ? SLIDES.length - 1 : SLIDES.findIndex(s => e < s.end)));
      if (e >= TOTAL && d < 0) return SLIDES[SLIDES.length - 1].start;
      const n = i + d;
      if (n >= SLIDES.length) return TOTAL;
      return SLIDES[Math.max(0, n)].start + 0.001;
    });
  }, []);

  const start = () => {
    setStarted(true); setElapsed(0); setRunning(true);
    document.documentElement.requestFullscreen?.().catch(() => {});
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); }
      else if (e.key === ' ' && started) { e.preventDefault(); setRunning(r => !r); }
      else if (e.key.toLowerCase() === 'f') document.documentElement.requestFullscreen?.().catch(() => {});
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, started]);

  useEffect(() => { document.documentElement.style.overflow = 'hidden'; return () => { document.documentElement.style.overflow = ''; }; }, []);

  return (
    <Page title="Pitch · RECAST" footer={false}>
      <div className="world-dark fixed inset-0 overflow-hidden bg-obsidian">
        <AnimatePresence mode="wait">
          {!started ? (
            <motion.div key="intro" className="grid h-full place-items-center p-6 text-center" exit={{ opacity: 0 }}>
              <div>
                <Logo size={48} />
                <p className="eyebrow mt-8 text-aluminium">For judges · BBA Future Leaders Challenge 2026–2027</p>
                <h1 className="display t-h1 mt-4">The 3-minute pitch</h1>
                <p className="mono mt-6 text-[clamp(3rem,8vw,6rem)] leading-none">3:00</p>
                <button onClick={start} className="group mx-auto mt-10 grid size-28 place-items-center rounded-full bg-molten text-ink shadow-[0_0_80px_rgba(255,106,26,.5)] transition-transform hover:scale-105" aria-label="Start the presentation">
                  <Play size={40} fill="currentColor" className="ml-1.5" />
                </button>
                <p className="mt-8 text-sm text-aluminium">Auto-advances on the official schedule. ← → to move · Space to pause · F for full screen</p>
                <Link to="/" className="mt-4 inline-block text-sm text-aluminium text-link">Back to the site</Link>
              </div>
            </motion.div>
          ) : ended ? (
            <motion.div key="end" className="grid h-full place-items-center p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
              <div className="max-w-4xl text-center">
                <Logo size={40} />
                <p className="mt-10 text-[clamp(1.15rem,2.2vw,1.9rem)] leading-snug">{ONE_SENTENCE}</p>
                <p className="pull mt-8 text-[clamp(1.2rem,2vw,1.7rem)] text-molten">{VISION}</p>
                <p className="display mt-10 text-[clamp(2.4rem,6vw,5rem)]">Pot for pot. Lead out.</p>
                <div className="mt-10 flex flex-wrap justify-center gap-3">
                  <button className="btn btn-primary" onClick={start}><RotateCcw size={18} aria-hidden /> Run again</button>
                  <Link className="btn btn-ghost on-dark" to="/">Explore the site</Link>
                </div>
                <p className="mt-10 caption text-aluminium">{FOOTNOTE}</p>
              </div>
            </motion.div>
          ) : (
            <motion.div key={idx} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              {idx === SLIDES.length - 1 ? slide.render(elapsed - slide.start) : (
                <div className="absolute inset-0 overflow-y-auto overscroll-contain px-6 pb-28 pt-32 md:px-16 md:pb-24 md:pt-20">
                  <div className="pointer-events-none fixed left-1/2 top-1/2 h-[60vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-molten/[.06] blur-[120px]" />
                  <div className="relative mx-auto flex min-h-full max-w-[1440px] flex-col justify-center">{slide.render(elapsed - slide.start)}</div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {started && !ended && (
          <>
            <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-4 bg-gradient-to-b from-obsidian via-obsidian/95 to-transparent px-6 pb-8 pt-5 md:bg-none md:pb-5 md:px-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mono text-xs text-aluminium">{fmt(slide.start)}–{fmt(slide.end)} · {slide.section}</span>
                {slide.badges.map(b => <span key={b} className="rounded-full border border-molten/50 bg-molten/10 px-2.5 py-1 mono text-[11px] text-molten">Canvas {b} · {CANVAS[b]}</span>)}
              </div>
              <Link to="/" className="grid size-10 place-items-center rounded-full border border-steel text-aluminium hover:text-bone" aria-label="Exit presentation"><X size={18} /></Link>
            </div>
            <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-obsidian via-obsidian/95 to-transparent px-6 pb-5 pt-8 md:bg-none md:pt-0 md:px-10">
              <div className="flex items-center gap-4">
                <button onClick={() => go(-1)} className="grid size-10 place-items-center rounded-full border border-steel hover:border-molten" aria-label="Previous slide"><ChevronLeft size={18} /></button>
                <button onClick={() => setRunning(r => !r)} className="grid size-10 place-items-center rounded-full border border-steel hover:border-molten" aria-label={running ? 'Pause' : 'Resume'}>{running ? <Pause size={16} /> : <Play size={16} />}</button>
                <button onClick={() => go(1)} className="grid size-10 place-items-center rounded-full border border-steel hover:border-molten" aria-label="Next slide"><ChevronRight size={18} /></button>
                <div className="relative flex h-1.5 flex-1 gap-1" aria-hidden>
                  {SLIDES.map((s, i) => (
                    <div key={i} className="relative h-full overflow-hidden rounded-full bg-steel" style={{ flex: s.end - s.start }}>
                      <div className="absolute inset-y-0 left-0 bg-molten" style={{ width: `${Math.min(100, Math.max(0, ((elapsed - s.start) / (s.end - s.start)) * 100))}%` }} />
                    </div>
                  ))}
                </div>
                <span className="mono text-2xl tabular-nums" role="timer" aria-label={`${fmt(TOTAL - elapsed)} remaining`}>{fmt(TOTAL - elapsed)}</span>
                <button onClick={() => document.documentElement.requestFullscreen?.().catch(() => {})} className="hidden size-10 place-items-center rounded-full border border-steel hover:border-molten md:grid" aria-label="Full screen"><Maximize size={16} /></button>
              </div>
            </div>
          </>
        )}
      </div>
    </Page>
  );
}
