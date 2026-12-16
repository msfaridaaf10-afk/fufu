import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { Button, Cite, CountUp, Eyebrow, FadeIn, Label, RevealLines } from '../components/ui';
import { PotStage, GlobeStage } from '../components/Stage3D';
import { SwabTest } from '../components/SwabTest';
import { Loop } from '../components/Loop';
import { SERVE } from '../components/Nav';
import { VISION } from '../components/Footer';
import { EASE, ScrollTrigger, seg } from '../lib/motion';
import { DOCUMENTED, EVIDENCE, GHANA } from '../data/geo';
import type { DotState } from '../three/Globe';

const BEATS = [
  { a: 0.14, b: 0.3, eyebrow: 'Invisible', text: 'Lead has no colour, no smell, no taste.' },
  { a: 0.32, b: 0.52, eyebrow: 'Every meal', text: 'It seeps out of the pot and into the food.' },
  { a: 0.58, b: 0.76, eyebrow: 'RECAST', text: 'We pull the poisoned metal out of the kitchen.' },
  { a: 0.82, b: 1.01, eyebrow: 'Lead-Safe', text: 'And recast it clean.' },
];

function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [p, setP] = useState(0);
  useEffect(() => {
    const st = ScrollTrigger.create({ trigger: wrap.current!, start: 'top top', end: 'bottom bottom', onUpdate: s => { progress.current = s.progress; setP(s.progress); } });
    return () => st.kill();
  }, []);
  const intro = 1 - seg(p, 0.03, 0.12);
  return (
    <section ref={wrap} className="world-dark relative" style={{ height: '520vh' }} aria-label="Introduction">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(60% 50% at 50% 55%, rgba(255,106,26,.13), transparent 70%)' }} />
        <PotStage progress={progress} className="absolute inset-0" />
        {/* intro copy */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-end pt-[72px] pb-[9svh] sm:justify-center sm:pb-0" style={{ opacity: intro, transform: `translateY(${(1 - intro) * -40}px)` }}>
          <div className="wrap">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }}>
              <Eyebrow className="text-aluminium">RECAST · Kumasi, Ghana → the world</Eyebrow>
            </motion.div>
            <RevealLines as="h1" delay={0.25} className="display t-hero mt-5 max-w-[14ch] text-[clamp(2.9rem,min(8.6vw,11.2svh),9.5rem)] [text-shadow:0_4px_60px_rgba(0,0,0,.6)]"
              lines={['The most', 'dangerous thing', 'in millions of', <>kitchens looks <span className="text-molten-grad">completely normal.</span></>]} />
            <div className="pointer-events-auto mt-10 flex flex-wrap gap-3" style={{ visibility: intro > 0.05 ? 'visible' : 'hidden' }}>
              <Button to="/how-it-works">See how it works <ArrowRight size={18} aria-hidden /></Button>
              <Button href="#swab" variant="ghost" className="on-dark">Test a pot</Button>
            </div>
          </div>
        </div>
        {/* story beats */}
        {BEATS.map((b, i) => {
          const o = Math.min(seg(p, b.a, b.a + 0.04), 1 - seg(p, b.b - 0.04, b.b));
          return (
            <div key={i} aria-hidden={o < 0.5} className="pointer-events-none absolute inset-x-0 bottom-[8svh] sm:bottom-[12svh]" style={{ opacity: o, transform: `translateY(${(1 - o) * 24}px)` }}>
              <div className="wrap">
                <p className={`eyebrow ${i === 3 ? 'text-certified' : i === 1 ? 'text-lead' : 'text-molten'}`}>{b.eyebrow}</p>
                <p className="display t-h1 mt-3 max-w-[16ch]">{b.text}</p>
              </div>
            </div>
          );
        })}
        <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-aluminium" style={{ opacity: intro }}>
          <ArrowDown size={20} strokeWidth={1.5} className="animate-bounce" aria-hidden />
        </div>
        <div className="absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col gap-2 md:flex" aria-hidden>
          {BEATS.map((b, i) => <span key={i} className="block h-8 w-[3px] rounded-full transition-colors" style={{ background: p >= b.a ? (i === 3 ? '#2FCB89' : i === 1 ? '#FF2E88' : '#FF6A1A') : '#2A2C31' }} />)}
        </div>
      </div>
    </section>
  );
}

function StatBand() {
  const stats = [
    { n: 800, suf: 'M', pre: 'up to ', label: 'children with blood lead at or above 5 µg/dL, about 1 in 3.', cite: 1 },
    { n: 765, suf: 'M', pre: '', label: 'IQ points lost by children under five in 2019.', cite: 2 },
    { n: 77, suf: '%', pre: '', label: 'of Ghanaian household pots tested could leach dangerous lead.', cite: 4 },
  ];
  return (
    <section className="world-dark border-y border-steel" aria-label="Key numbers">
      <div className="wrap grid divide-y divide-steel md:grid-cols-3 md:divide-x md:divide-y-0">
        {stats.map((s, i) => (
          <FadeIn key={i} delay={i * 0.1} className="px-2 py-12 md:px-10 md:py-16">
            {s.pre && <p className="mono text-sm text-aluminium">{s.pre.trim()}</p>}
            <p className={`text-[clamp(3.5rem,7vw,6.5rem)] leading-none font-semibold tracking-tight ${i === 2 ? 'tx-lead' : ''}`}><CountUp to={s.n} suffix={s.suf} /></p>
            <p className="mt-4 text-aluminium measure">{s.label}<Cite id={s.cite} /></p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function WhoWeServe() {
  const sizes = ['md:col-span-7 md:row-span-2', 'md:col-span-5', 'md:col-span-5', 'md:col-span-12'];
  return (
    <section className="section-sm" aria-labelledby="serve-h">
      <div className="wrap">
        <Eyebrow className="text-stone">Who we serve</Eyebrow>
        <RevealLines lines={['Four people.', 'One loop.']} className="display t-h1 mt-4" />
        <div id="serve-h" className="sr-only">Who we serve</div>
        <div className="mt-14 grid gap-6 md:grid-cols-12">
          {SERVE.map(({ to, label, text, Art }, i) => (
            <FadeIn key={to} delay={i * 0.06} className={sizes[i]}>
              <Link to={to} className={`group bento surface-light card-lift relative flex h-full flex-col overflow-hidden p-8 ${i === 0 ? 'min-h-[420px]' : 'min-h-[240px]'} ${i === 3 ? 'md:flex-row md:items-center md:gap-10' : ''}`}>
                <Art className={`${i === 0 ? 'h-52' : 'h-28'} w-auto self-start transition-transform duration-700 group-hover:scale-[1.04]`} />
                <div className={i === 3 ? 'md:flex-1' : 'mt-auto pt-8'}>
                  <h3 className="display t-h2">{label}</h3>
                  <p className="muted mt-2 text-[17px]">{text}</p>
                </div>
                <span className="absolute right-6 top-6 grid size-11 place-items-center rounded-full border border-black/10 transition-colors group-hover:border-molten group-hover:bg-molten" aria-hidden><ArrowUpRight size={18} /></span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyNow() {
  const items = [
    { k: 'A first', t: 'Ghana has published its first legal lead limit for aluminium cookware.', c: 8 },
    { k: 'US$150M', t: 'An initial US$150 million for lead mitigation in developing countries, through 2030.', c: 9 },
    { k: '2021', t: 'Leaded petrol ended worldwide after a 19-year campaign. It can be done.', c: 16 },
  ];
  return (
    <section className="border-y border-black/10 bg-white/60" aria-labelledby="whynow">
      <div className="wrap grid gap-10 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-3">
          <Eyebrow className="text-stone">Why now</Eyebrow>
          <h2 id="whynow" className="display t-h2 mt-3">The rules just changed.</h2>
        </div>
        {items.map((x, i) => (
          <FadeIn key={i} delay={i * 0.08} className="md:col-span-3">
            <p className="display text-5xl tx-molten">{x.k}</p>
            <p className="mt-3 text-[17px]">{x.t}<Cite id={x.c} /></p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function MiniGlobe() {
  const states = useRef<Record<string, DotState>>({});
  useEffect(() => {
    states.current = Object.fromEntries(DOCUMENTED.map(id => [id, id === GHANA ? 'home' : 'lead']));
  }, []);
  return (
    <section className="world-dark relative overflow-hidden" aria-labelledby="world-h">
      <div className="wrap grid items-center gap-10 py-24 md:grid-cols-12 md:py-32">
        <div className="md:col-span-6 order-2 md:order-1">
          <Eyebrow className="text-aluminium">From one city to the world</Eyebrow>
          <RevealLines lines={['Ghana is the proof.', <span className="text-molten-grad">The world is the mission.</span>]} className="display t-h1 mt-4" />
          <p className="lede text-aluminium mt-6 measure">{VISION}</p>
          <p className="mt-4 text-[15px] text-aluminium measure">Pink dots mark countries our sources name for lead in pots, spices or children’s blood: {DOCUMENTED.map(id => EVIDENCE[id].name).join(', ')}.</p>
          <div className="mt-8"><Button to="/global">See where we’re going <ArrowRight size={18} aria-hidden /></Button></div>
        </div>
        <div className="md:col-span-6 order-1 md:order-2">
          <GlobeStage states={states} className="mx-auto aspect-square w-full max-w-[560px]" title="A rotating globe. Ghana glows orange; countries named in our sources glow pink." />
        </div>
      </div>
    </section>
  );
}

function ClosingCTA() {
  return (
    <section data-world="light" className="relative overflow-hidden bg-molten text-ink" aria-labelledby="cta-h">
      <div className="absolute inset-0 opacity-60" style={{ background: 'radial-gradient(60% 80% at 80% 20%, #FFB347, transparent 60%)' }} />
      <div className="wrap relative flex flex-col items-start justify-between gap-10 py-24 md:flex-row md:items-end md:py-32">
        <h2 id="cta-h" className="display t-h1 max-w-[14ch]">Is your pot safe? Find out for free.</h2>
        <div className="flex flex-wrap gap-3">
          <Link to="/families#book" className="btn bg-ink text-bone hover:bg-obsidian" data-cursor="hover">Book a free pot test <ArrowRight size={18} aria-hidden /></Link>
          <Link to="/partners" className="btn btn-ghost border-ink/40 text-ink hover:border-ink" data-cursor="hover">Fund the pilot</Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  usePageWorld('dark');
  const root = useRef<HTMLDivElement>(null);
  const loopWrap = useRef<HTMLDivElement>(null);
  const onLoop = useCallback((p: number) => {
    const t = seg(p, 0.15, 0.85);
    root.current?.style.setProperty('--t', String(t));
    if (loopWrap.current) loopWrap.current.dataset.world = t > 0.5 ? 'light' : 'dark';
  }, []);

  return (
    <Page title="RECAST · Pot for pot. Lead out.">
      <div ref={root} style={{ ['--t' as string]: 0 }}>
        <Hero />
        <StatBand />
        <section id="swab" className="world-dark section scroll-mt-20" aria-label="The swab test">
          <div className="wrap"><SwabTest /></div>
        </section>
        <div
          ref={loopWrap}
          data-world="dark"
          className="relative"
          style={{
            background: 'color-mix(in oklab, #0A0A0B, #F5F0E8 calc(var(--t) * 100%))',
            color: 'color-mix(in oklab, #ECE8E1, #111214 calc(var(--t) * 100%))',
          }}
        >
          <Loop onProgress={onLoop} />
        </div>
        <div className="world-light">
          <section className="section-sm" aria-label="The shift">
            <div className="wrap">
              <motion.p className="pull t-h1 max-w-[22ch]" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: EASE }}>
                “The fix isn’t a warning label. It’s a <span className="tx-molten">better pot</span>, and a reason for everyone to swap.”
              </motion.p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Label tone="safe">Self-sustaining by design</Label>
                <span className="muted text-[15px]">Pot swaps have been tried before.<Cite id={17} /> RECAST aims to make them pay for themselves.</span>
              </div>
            </div>
          </section>
          <WhoWeServe />
          <WhyNow />
        </div>
        <MiniGlobe />
        <ClosingCTA />
      </div>
    </Page>
  );
}
