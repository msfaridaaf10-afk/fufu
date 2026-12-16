import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ArrowRight, EyeOff, Factory, FlaskConical } from 'lucide-react';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { Button, Cite, CountUp, Eyebrow, FadeIn, Label, RevealLines } from '../components/ui';
import { BowlArt, ChildArt, PotArt } from '../components/Illustrations';
import { DotMap } from '../components/DotMap';
import { DOCUMENTED, EVIDENCE } from '../data/geo';
import { EASE } from '../lib/motion';
import type { DotState } from '../three/Globe';

function ScrapArt() {
  return (
    <svg viewBox="0 0 400 300" className="w-full" role="img" aria-label="Scrap metal (an engine part, a radiator, cans and an old appliance) melting into a backyard furnace">
      <g stroke="#A8ADB5" strokeWidth="2" fill="#16171A">
        <g transform="translate(30 40)"><circle cx="40" cy="40" r="36" /><circle cx="40" cy="40" r="12" />{Array.from({ length: 10 }).map((_, i) => <rect key={i} x="36" y="-2" width="8" height="12" transform={`rotate(${i * 36} 40 40)`} />)}</g>
        <g transform="translate(140 30)"><rect width="90" height="70" rx="4" />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${10 + i * 10} 6 V64`} />)}</g>
        <g transform="translate(260 40)"><rect width="34" height="60" rx="6" /><rect x="44" y="10" width="34" height="60" rx="6" /><path d="M0 10 h34 M44 20 h34" /></g>
        <g transform="translate(40 140)"><rect width="80" height="60" rx="6" /><circle cx="40" cy="30" r="16" /></g>
      </g>
      <path d="M150 160 q60 30 90 60" stroke="#FF2E88" strokeWidth="2" strokeDasharray="5 6" />
      <path d="M300 120 q-20 50 -40 90" stroke="#FF2E88" strokeWidth="2" strokeDasharray="5 6" />
      <path d="M200 290 v-60 a50 40 0 0 1 100 0 v60 z" fill="#2A2C31" stroke="#A8ADB5" strokeWidth="2" />
      <path d="M222 290 q28 -60 56 0z" fill="#FF6A1A" />
      <path d="M232 290 q18 -34 36 0z" fill="#FFB347" />
      {[[240, 220], [262, 206], [280, 226], [252, 196]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.5" fill="#FF2E88" />)}
    </svg>
  );
}

function CleanerScrapArt() {
  return (
    <svg viewBox="0 0 400 300" className="w-full" role="img" aria-label="Two piles of scrap: dirty-looking and clean-looking. Both pots leach lead.">
      {[0, 1].map(k => (
        <g key={k} transform={`translate(${k * 200 + 20} 30)`}>
          <text x="80" y="0" textAnchor="middle" fill="#A8ADB5" fontFamily="JetBrains Mono Variable, monospace" fontSize="13">{k ? '“CLEANER” SCRAP' : 'MIXED SCRAP'}</text>
          <g transform="translate(10 20)">
            {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={(i % 4) * 36} y={Math.floor(i / 4) * 30} width="30" height="24" rx="4" fill={k ? '#c9ccd1' : '#3a3d43'} stroke="#A8ADB5" />)}
          </g>
          <path d="M80 100 v40" stroke="#A8ADB5" strokeDasharray="4 5" />
          <g transform="translate(0 150) scale(.66)"><PotSvg /></g>
        </g>
      ))}
    </svg>
  );
}
function PotSvg() {
  return (
    <g>
      <ellipse cx="120" cy="110" rx="118" ry="70" fill="#FF2E88" opacity=".18" />
      <path d="M36 56 h168 l-10 92 a18 18 0 0 1 -18 16 H64 a18 18 0 0 1 -18 -16 z" fill="#5b5f66" stroke="#A8ADB5" strokeWidth="2" />
      <rect x="28" y="48" width="184" height="12" rx="6" fill="#c9ccd1" />
      {[[80, 100], [130, 120], [160, 92], [100, 140], [150, 146]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="#FF2E88" />)}
    </g>
  );
}

const CHAPTERS: { id: string; eyebrow: string; title: string; body: ReactNode; visual: ReactNode }[] = [
  {
    id: 'ama', eyebrow: 'An illustrative story', title: 'Ama’s pot',
    body: (
      <>
        <p className="lede">Ama cooks for her two children every night in the pot her mother gave her…</p>
        <p className="mt-5 text-aluminium">It is the best pot in the house. Heavy, shiny, bought from a local maker. Nothing about it looks wrong. Every evening, a little lead moves from the metal into the stew.</p>
        <Label className="mt-6">Illustrative · a composite, not a real person</Label>
      </>
    ),
    visual: <div className="relative"><PotArt dark state="plain" className="w-full" title="Ama’s cooking pot" /><BowlArt dark lead={0.4} className="absolute -bottom-6 right-0 w-2/5" title="A bowl of stew" /></div>,
  },
  {
    id: 'brain', eyebrow: 'Chapter 1', title: 'What lead does to a child’s brain',
    body: (
      <>
        <p className="lede">Lead harms the developing brain. The damage is quiet, and it lasts.</p>
        <p className="mt-5 text-aluminium">About 1 in 3 children, up to 800 million, have blood lead at or above 5 µg/dL.<Cite id={1} /> In 2019, lead exposure was linked to 765 million IQ points lost in children under five.<Cite id={2} /></p>
      </>
    ),
    visual: (
      <div className="relative mx-auto grid max-w-[420px] place-items-center">
        <div className="absolute top-[8%] size-48 rounded-full bg-lead/30 blur-3xl" />
        <ChildArt className="relative h-[340px]" title="Silhouette of a child" />
        <p className="absolute bottom-0 right-0 mono text-lead text-5xl font-semibold">−765M</p>
      </div>
    ),
  },
  {
    id: 'where', eyebrow: 'Chapter 2', title: 'Where it hides',
    body: (
      <>
        <p className="lede">In the pot. Artisanal pots are cast from scrap: engine parts, radiators, cans, old appliances.<Cite id={5} /></p>
        <p className="mt-5 text-aluminium">Across 25+ low- and middle-income countries, 52% of metal foodware samples had high lead, mostly aluminium.<Cite id={3} /> In a Ghana national study, 224 of 293 household pots (77%) could leach dangerous lead.<Cite id={4} /></p>
      </>
    ),
    visual: <ScrapArt />,
  },
  {
    id: 'cleaner', eyebrow: 'Chapter 3', title: 'Why “cleaner scrap” doesn’t work',
    body: (
      <>
        <p className="lede">The obvious fix is to pick better scrap. Researchers tested it. Metals still leached.<Cite id={6} /></p>
        <p className="mt-5 text-aluminium">You can’t sort lead out by eye. The answer is a clean, tested metal supply, and that is what RECAST sells to pot makers.</p>
      </>
    ),
    visual: <CleanerScrapArt />,
  },
  {
    id: 'nobody', eyebrow: 'Chapter 4', title: 'Why nobody has fixed it',
    body: (
      <ul className="space-y-6">
        {[
          { I: EyeOff, t: 'Invisible harm', d: 'No colour, smell or taste. Symptoms show up years later, in school.' },
          { I: Factory, t: 'Informal workshops', d: 'Pots come from small, informal foundries with no supply of clean, tested metal.' },
          { I: FlaskConical, t: 'No testing', d: 'Families have no way to check. Ghana only recently published its first legal limit for cookware.' },
        ].map(({ I, t, d }) => (
          <li key={t} className="flex gap-4"><I size={24} strokeWidth={1.5} className="mt-1 shrink-0 text-lead" aria-hidden /><div><p className="font-semibold">{t}</p><p className="text-aluminium">{d}{t === 'No testing' ? <Cite id={8} /> : null}</p></div></li>
        ))}
      </ul>
    ),
    visual: (
      <div className="relative mx-auto max-w-[460px]">
        <PotArt dark state="plain" className="w-full opacity-40" />
        <p className="absolute inset-0 grid place-items-center display text-[5rem] text-bone/90">?</p>
      </div>
    ),
  },
  {
    id: 'cost', eyebrow: 'Chapter 5', title: 'The cost to whole economies',
    body: (
      <>
        <p className="lede">Lost IQ means lost earnings. Across a country, it adds up.</p>
        <p className="mt-5 text-aluminium">In 2019, lead exposure cost the world about US$6 trillion, roughly 7% of global GDP. It was also linked to 5.5 million adult deaths from heart disease.<Cite id={2} /></p>
      </>
    ),
    visual: (
      <div className="text-center">
        <p className="display t-giant text-lead" style={{ textShadow: '0 0 80px rgba(255,46,136,.35)' }}>$6T</p>
        <p className="mono text-aluminium mt-4">≈ 7% of global GDP · 2019</p>
      </div>
    ),
  },
];

function Chapter({ i, setActive, children }: { i: number; setActive: (i: number) => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  useEffect(() => { if (inView) setActive(i); }, [inView, i, setActive]);
  return <div ref={ref} className="flex min-h-[90svh] items-center py-20">{children}</div>;
}

function MapReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-30% 0px' });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setN(x => (x >= DOCUMENTED.length ? x : x + 1)), 700);
    return () => clearInterval(t);
  }, [inView]);
  const states: Record<string, DotState> = Object.fromEntries(DOCUMENTED.slice(0, n).map(id => [id, 'lead']));
  return (
    <section ref={ref} className="world-dark section" aria-labelledby="map-h">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow className="text-lead">Not just Ghana</Eyebrow>
            <RevealLines lines={['A problem the size', 'of the map.']} className="display t-h1 mt-4" />
          </div>
          <p className="md:col-span-5 text-aluminium measure">Pure Earth screened metal foodware in 25+ low- and middle-income countries. 52% of samples had high lead.<Cite id={3} /></p>
        </div>
        <div className="relative mt-12">
          <DotMap states={states} className="w-full" title={`World map. Countries lit pink: ${DOCUMENTED.slice(0, n).map(id => EVIDENCE[id].name).join(', ') || 'none yet'}.`} />
          <div className="absolute left-0 top-0 rounded-2xl border border-steel bg-graphite/80 p-4 backdrop-blur">
            <p className="mono text-4xl text-lead">{n}<span className="text-aluminium text-lg"> / 25+</span></p>
            <p className="caption text-aluminium mt-1">countries highlighted</p>
          </div>
        </div>
        <ul className="mt-8 flex flex-wrap gap-2" aria-live="polite">
          {DOCUMENTED.slice(0, n).map(id => (
            <motion.li key={id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ ease: EASE }} className="rounded-full border border-lead/40 bg-lead/10 px-3 py-1 text-sm">
              {EVIDENCE[id].name}{EVIDENCE[id].cite ? <Cite id={EVIDENCE[id].cite!} /> : null}
            </motion.li>
          ))}
        </ul>
        <p className="caption text-aluminium mt-6 max-w-2xl">Lit countries are the ones our sources name directly. Pure Earth’s full screening covers 25+ countries; we don’t show the ones we can’t source individually.</p>
      </div>
    </section>
  );
}

export default function Problem() {
  usePageWorld('dark');
  const [active, setActive] = useState(0);
  return (
    <Page title="The Problem · RECAST">
      <div className="world-dark">
        <section className="relative overflow-hidden pt-40 pb-20 md:pt-52">
          <div className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-lead/10 blur-[140px]" />
          <div className="wrap relative">
            <Eyebrow className="text-lead">The problem</Eyebrow>
            <RevealLines as="h1" lines={['Lead hides', 'in plain sight.']} className="display t-hero mt-5" />
            <FadeIn delay={0.4}><p className="lede text-aluminium mt-8 measure">In many low- and middle-income countries, everyday aluminium pots are cast from mixed scrap. They leach lead into food. No one can see it, smell it or taste it.</p></FadeIn>
          </div>
        </section>

        <section className="wrap grid gap-10 lg:grid-cols-12" aria-label="The story, in chapters">
          <div className="lg:col-span-6 lg:order-2">
            <div className="sticky top-0 hidden h-[100svh] items-center lg:flex">
              <AnimatePresence mode="wait">
                <motion.div key={active} className="w-full" initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 1.02, filter: 'blur(8px)' }} transition={{ duration: 0.7, ease: EASE }}>
                  {CHAPTERS[active].visual}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="lg:col-span-5 lg:order-1">
            {CHAPTERS.map((c, i) => (
              <Chapter key={c.id} i={i} setActive={setActive}>
                <div>
                  <div className="mb-10 lg:hidden">{c.visual}</div>
                  <p className={`eyebrow ${i === 0 ? 'text-molten' : 'text-lead'}`}>{c.eyebrow}</p>
                  <h2 className="display t-h2 mt-3">{c.title}</h2>
                  <div className="mt-6 measure">{c.body}</div>
                </div>
              </Chapter>
            ))}
          </div>
        </section>

        <section className="border-y border-steel" aria-label="The scale">
          <div className="wrap grid gap-10 py-20 md:grid-cols-3">
            <div><p className="text-[clamp(3rem,6vw,5rem)] font-semibold leading-none"><CountUp to={52} suffix="%" /></p><p className="mt-3 text-aluminium">of metal foodware samples in 25+ countries had high lead.<Cite id={3} /></p></div>
            <div><p className="text-[clamp(3rem,6vw,5rem)] font-semibold leading-none"><CountUp to={5.5} decimals={1} suffix="M" /></p><p className="mt-3 text-aluminium">adult heart-disease deaths linked to lead in 2019.<Cite id={2} /></p></div>
            <div><p className="text-[clamp(3rem,6vw,5rem)] font-semibold leading-none text-lead"><CountUp to={224} /><span className="text-aluminium text-2xl"> / 293</span></p><p className="mt-3 text-aluminium">Ghanaian household pots that could leach dangerous lead.<Cite id={4} /></p></div>
          </div>
        </section>

        <MapReveal />

        <section className="section-sm text-center" aria-label="Next">
          <div className="wrap">
            <p className="pull t-h2 mx-auto max-w-[24ch]">The danger is invisible. The fix doesn’t have to be.</p>
            <div className="mt-10"><Button to="/how-it-works">See how RECAST works <ArrowRight size={18} aria-hidden /></Button></div>
          </div>
        </section>
      </div>
    </Page>
  );
}
