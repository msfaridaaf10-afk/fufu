import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { GlobeStage } from '../components/Stage3D';
import { DotMap } from '../components/DotMap';
import { VISION } from '../components/Footer';
import { Cite, Eyebrow, FadeIn, Label, RevealLines } from '../components/ui';
import { DOCUMENTED, EVIDENCE, GHANA, PHASES } from '../data/geo';
import { EASE, ScrollTrigger } from '../lib/motion';
import type { DotState } from '../three/Globe';

function GlobeRoadmap() {
  const wrap = useRef<HTMLDivElement>(null);
  const states = useRef<Record<string, DotState>>(Object.fromEntries(DOCUMENTED.map(id => [id, id === GHANA ? 'home' : 'lead'])));
  const focus = useRef<number | null>(null);
  const [phase, setPhase] = useState(-1);
  const [hover, setHover] = useState<{ id: string; x: number; y: number } | null>(null);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: wrap.current!, start: 'top top', end: 'bottom bottom',
      onUpdate: s => setPhase(s.progress < 0.12 ? -1 : Math.min(PHASES.length - 1, Math.floor(((s.progress - 0.12) / 0.86) * PHASES.length))),
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    const next: Record<string, DotState> = Object.fromEntries(DOCUMENTED.map(id => [id, id === GHANA ? 'home' : 'lead']));
    PHASES.forEach((ph, i) => { if (i <= phase) ph.countries.forEach(c => { next[c] = 'safe'; }); });
    states.current = next;
    const ph = PHASES[Math.max(0, phase)];
    focus.current = phase < 0 ? null : EVIDENCE[ph.countries[0]].centre[0];
  }, [phase]);

  const arcs = PHASES.slice(1).flatMap((ph, i) => ph.countries.map(c => ({ to: EVIDENCE[c].centre, live: phase >= i + 1 })));
  const ev = hover ? EVIDENCE[hover.id] : null;

  return (
    <section ref={wrap} className="world-dark relative" style={{ height: '420vh' }} aria-label="Roadmap on the globe">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(50% 50% at 65% 50%, rgba(255,106,26,.10), transparent 70%)' }} />
        <div className="wrap grid h-full items-center gap-6 lg:grid-cols-12">
          <div className="relative z-10 order-2 lg:order-1 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div key={phase} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease: EASE }} aria-live="polite">
                {phase < 0 ? (
                  <>
                    <p className="eyebrow text-lead">Documented in our sources</p>
                    <p className="display t-h2 mt-3">Pink: where lead has been found in pots, spices or children’s blood.</p>
                    <p className="mt-4 text-aluminium">Scroll to light up the roadmap. Hover a country for the evidence.</p>
                  </>
                ) : (
                  <>
                    <p className="mono text-sm text-molten">PHASE {PHASES[phase].n} · {PHASES[phase].region.toUpperCase()}</p>
                    <p className="display t-h1 mt-3">{PHASES[phase].name}</p>
                    <p className="mt-4 text-[17px] measure">{PHASES[phase].text}<Cite id={[...PHASES[phase].cite]} /></p>
                    <Label tone="warn" className="mt-5">Planned — subject to pilot results</Label>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
            <ol className="mt-8 flex gap-2" aria-hidden>
              {PHASES.map((ph, i) => <li key={ph.key} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= phase ? 'bg-certified' : 'bg-steel'}`} />)}
            </ol>
          </div>
          <div className="relative order-1 lg:order-2 lg:col-span-7">
            <GlobeStage states={states} arcs={arcs} focusLon={focus} spin onHover={(id, x, y) => setHover(id ? { id, x, y } : null)}
              className="mx-auto aspect-square w-full max-w-[min(680px,58svh)] lg:max-w-[min(720px,88svh)]" title="Interactive globe showing RECAST's planned expansion from Ghana." />
          </div>
        </div>
        {ev && hover && (
          <div className="pointer-events-none fixed z-50 w-72 rounded-2xl border border-steel bg-graphite/95 p-4 shadow-2xl backdrop-blur" style={{ left: Math.min(hover.x + 16, innerWidth - 300), top: hover.y + 16 }}>
            <p className="display text-2xl">{ev.name}</p>
            <p className="mt-1 text-[15px] text-bone/90">{ev.text}</p>
            <p className="mono mt-2 text-xs text-molten">{ev.cite ? `Source [${ev.cite}]` : 'Source to be added'}</p>
          </div>
        )}
      </div>
    </section>
  );
}

function Timeline() {
  const crops: Record<string, string> = { prove: '420 150 160 90', wa: '430 150 180 100', latam: '200 160 160 130', sa: '640 90 160 110' };
  return (
    <section className="world-dark section-sm" aria-labelledby="road-h">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="road-h" className="display t-h1">The roadmap</h2>
          <Label tone="warn">All phases planned — subject to pilot results</Label>
        </div>
        <ol className="no-scrollbar -mx-5 mt-12 flex snap-x gap-6 overflow-x-auto px-5 pb-4 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          {PHASES.map((ph, i) => {
            const st: Record<string, DotState> = Object.fromEntries(ph.countries.map(c => [c, i === 0 ? 'home' : 'safe']));
            return (
              <FadeIn as="li" key={ph.key} delay={i * 0.08} className="w-[80vw] max-w-[340px] shrink-0 snap-start lg:w-auto lg:max-w-none">
                <div className="relative pt-8">
                  <span className="absolute left-0 top-0 mono text-sm text-molten">0{ph.n}</span>
                  <span className="absolute left-10 right-0 top-2.5 h-px bg-steel" aria-hidden />
                  <div className="bento surface-dark overflow-hidden">
                    <DotMap states={st} viewBox={crops[ph.key]} title={`Mini map: ${ph.region}`} className="h-40 w-full bg-obsidian" />
                    <div className="p-6">
                      <p className="mono text-xs text-aluminium">PHASE {ph.n} · {ph.region.toUpperCase()}</p>
                      <h3 className="display t-h3 mt-2">{ph.name}</h3>
                      <p className="mt-2 text-[15px] text-aluminium">{ph.text}<Cite id={[...ph.cite]} /></p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

const BOX = [
  { t: 'Testing kit', d: 'Instant swabs and a handheld XRF reader.' },
  { t: 'The RECAST app and global pot registry', d: 'QR codes, test results and kilos removed.' },
  { t: 'The Lead-Safe certification standard', d: 'One mark, the same everywhere.' },
  { t: 'A maker-training programme', d: 'Casting with clean ingot, batch testing.' },
  { t: 'A regulatory playbook', d: 'For working with national standards agencies.' },
  { t: 'A smelter chain-of-custody protocol', d: 'So leaded metal never returns to food.' },
  { t: 'A funder-reporting dashboard', d: 'Verified kilos removed, for results-based payments.' },
];

/** ★ Exchange-in-a-box: an exploded isometric box. */
function ExchangeBox() {
  const ref = useRef<HTMLDivElement>(null);
  const open = useInView(ref, { once: true, margin: '-25% 0px' });
  const items = [
    { x: 70, y: 40, c: '#FF2E88' }, { x: 230, y: 10, c: '#FF6A1A' }, { x: 390, y: 40, c: '#2FCB89' },
    { x: 30, y: 170, c: '#FF6A1A' }, { x: 430, y: 170, c: '#111214' }, { x: 110, y: 290, c: '#A8ADB5' }, { x: 350, y: 290, c: '#2FCB89' },
  ];
  return (
    <section className="world-light section" aria-labelledby="box-h">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <Eyebrow className="tx-molten">Exchange-in-a-box</Eyebrow>
          <h2 id="box-h" className="display t-h1 mt-3">What every new country receives.</h2>
          <ol className="mt-8 space-y-4">
            {BOX.map((b, i) => (
              <motion.li key={b.t} className="flex gap-4" initial={{ opacity: 0, x: -12 }} animate={open ? { opacity: 1, x: 0 } : undefined} transition={{ delay: 0.5 + i * 0.12, duration: 0.6, ease: EASE }}>
                <span className="grid size-8 shrink-0 place-items-center rounded-full mono text-sm font-bold text-ink" style={{ background: items[i].c === '#111214' ? '#D9D3C8' : items[i].c }}>{i + 1}</span>
                <span><span className="font-semibold">{b.t}</span><span className="muted"> · {b.d}</span></span>
              </motion.li>
            ))}
          </ol>
        </div>
        <div ref={ref} className="lg:col-span-7">
          <svg viewBox="-20 -70 600 640" className="w-full" role="img" aria-label="An open box with seven items rising out of it: a testing kit, the app and registry, the certification standard, maker training, a regulatory playbook, a smelter protocol and a funder dashboard.">
            {/* box base (isometric) */}
            <g transform="translate(280 400)">
              <path d="M-150 -40 L0 -115 L150 -40 L0 35 Z" fill="#ECE6DB" stroke="#111214" strokeWidth="2" />
              <path d="M-150 -40 V60 L0 135 V35 Z" fill="#FF6A1A" stroke="#111214" strokeWidth="2" />
              <path d="M150 -40 V60 L0 135 V35 Z" fill="#C2410C" stroke="#111214" strokeWidth="2" />
              <text x="-75" y="60" fontFamily="Anton, Impact, sans-serif" fontSize="26" fill="#111214" transform="skewY(26.5) translate(0 37)">RECAST</text>
              {/* lid */}
              <motion.g initial={{ y: 0, rotate: 0 }} animate={open ? { y: -190, x: 150, rotate: 12 } : undefined} transition={{ duration: 1.1, ease: EASE }}>
                <path d="M-155 -42 L0 -120 L155 -42 L0 36 Z" fill="#FFB347" stroke="#111214" strokeWidth="2" />
                <path d="M-155 -42 V-28 L0 50 V36 Z" fill="#FF6A1A" stroke="#111214" strokeWidth="2" />
                <path d="M155 -42 V-28 L0 50 V36 Z" fill="#C2410C" stroke="#111214" strokeWidth="2" />
              </motion.g>
            </g>
            {items.map((it, i) => (
              <motion.g key={i} initial={{ x: 280 - 40, y: 360, opacity: 0, scale: 0.4 }} animate={open ? { x: it.x, y: it.y, opacity: 1, scale: 1 } : undefined} transition={{ delay: 0.4 + i * 0.12, duration: 1, ease: EASE }}>
                <rect width="90" height="90" rx="18" fill="#fff" stroke="#111214" strokeWidth="2" />
                <circle cx="45" cy="38" r="18" fill={it.c} opacity={it.c === '#111214' ? 1 : 0.9} />
                <text x="45" y="44" textAnchor="middle" fontFamily="JetBrains Mono Variable, monospace" fontWeight="700" fontSize="16" fill={it.c === '#111214' ? '#fff' : '#111214'}>{i + 1}</text>
                <rect x="20" y="66" width="50" height="5" rx="2.5" fill="#D9D3C8" />
              </motion.g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}

function Checklist() {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20% 0px' });
  const items = ['Documented lead in local cookware', 'A national cookware standard, existing or in progress', 'A formal smelter partner', 'Active lead-prevention funders or NGOs', 'A local operating partner'];
  return (
    <section className="world-light section-sm pt-0" aria-labelledby="choose-h">
      <div className="wrap grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Eyebrow className="muted">How we choose the next country</Eyebrow>
          <h2 id="choose-h" className="display t-h1 mt-3">Five boxes to tick.</h2>
        </div>
        <ul ref={ref} className="md:col-span-7 space-y-3">
          {items.map((t, i) => (
            <li key={t} className="flex items-center gap-4 rounded-2xl bg-white p-5 text-[17px]">
              <motion.span className="grid size-9 shrink-0 place-items-center rounded-full border-2" initial={{ backgroundColor: 'rgba(47,203,137,0)', borderColor: '#D9D3C8' }} animate={inView ? { backgroundColor: '#2FCB89', borderColor: '#2FCB89' } : undefined} transition={{ delay: 0.2 + i * 0.25, duration: 0.4 }}>
                <svg viewBox="0 0 24 24" className="size-5" aria-hidden><motion.path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#0A0A0B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={inView ? { pathLength: 1 } : undefined} transition={{ delay: 0.3 + i * 0.25, duration: 0.5 }} /></svg>
              </motion.span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function GlobalModel() {
  return (
    <section className="world-light section-sm pt-0" aria-labelledby="model-h">
      <div className="wrap">
        <div className="bento surface-light p-8 md:p-14">
          <Eyebrow className="tx-molten">The global model</Eyebrow>
          <h2 id="model-h" className="display t-h1 mt-3 max-w-[20ch]">Run locally. One standard worldwide.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { t: 'Local operators', d: 'Run exchanges under licence. Local people, local stalls, local makers keep their jobs.' },
              { t: 'RECAST provides', d: 'The system, the Lead-Safe certification and the global pot registry.' },
              { t: 'RECAST earns', d: 'A licence fee plus a share of verified results-based payments.' },
            ].map((x, i) => (
              <div key={x.t} className="relative rounded-[20px] bg-cream p-6">
                <span className="mono text-sm tx-molten">0{i + 1}</span>
                <p className="display t-h3 mt-3">{x.t}</p>
                <p className="muted mt-2 text-[17px]">{x.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[17px]">One global standard keeps it honest.</p>
        </div>
      </div>
    </section>
  );
}

export default function Global() {
  usePageWorld('dark');
  return (
    <Page title="Where We’re Going · RECAST">
      <div className="world-dark">
        <section className="relative overflow-hidden pt-40 pb-10 md:pt-52">
          <div className="wrap">
            <Eyebrow className="text-molten">Where we’re going</Eyebrow>
            <RevealLines as="h1" lines={['One pot in Kumasi.', <span className="text-molten-grad">Millions of kitchens next.</span>]} className="display t-hero mt-5" />
            <FadeIn delay={0.3}><p className="lede text-aluminium mt-8 measure">{VISION}</p></FadeIn>
            <FadeIn delay={0.4}><p className="mt-4 text-aluminium measure">Nearly half of the children with elevated blood lead live in South Asia.<Cite id={12} /> Pure Earth is already helping governments in 20+ countries.<Cite id={14} /></p></FadeIn>
          </div>
        </section>
      </div>
      <GlobeRoadmap />
      <Timeline />
      <ExchangeBox />
      <Checklist />
      <GlobalModel />
      <section className="world-light relative grid min-h-[100svh] place-items-center overflow-hidden" aria-label="Closing">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(60% 60% at 50% 60%, rgba(255,179,71,.35), transparent 70%)' }} />
        <div className="wrap relative text-center">
          <RevealLines lines={['The world took lead', 'out of petrol.', <span className="tx-molten">Now let’s take it</span>, <span className="tx-molten">out of the pot.</span>]} className="display t-hero mx-auto" />
          <FadeIn delay={0.6}><p className="mt-10 text-[15px] muted">Leaded petrol ended worldwide in July 2021, after a 19-year campaign.<Cite id={16} /></p></FadeIn>
        </div>
      </section>
    </Page>
  );
}

