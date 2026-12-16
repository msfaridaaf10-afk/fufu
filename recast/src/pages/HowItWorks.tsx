import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { Button, Cite, Eyebrow, FadeIn, Label, RevealLines } from '../components/ui';
import { CreditArt, IngotArt, PotArt, SmelterArt, TestArt } from '../components/Illustrations';
import { ScrollTrigger, prefersReducedMotion } from '../lib/motion';

const STEPS = [
  { n: '01', t: 'Free test', d: 'Bring any pot to a RECAST stall or school visit. A swab shows lead in minutes. A handheld XRF reader confirms it.', Art: TestArt },
  { n: '02', t: 'Trade-in credit', d: 'If your pot fails, it becomes credit. The heavier the pot, the bigger the credit toward a safe one.', Art: CreditArt },
  { n: '03', t: 'Certified pot', d: 'Take home a certified lead-safe pot, with a code you can check online.', Art: (p: { className?: string }) => <PotArt {...p} dark={false} state="safe" /> },
  { n: '04', t: 'Toxic metal leaves the food chain', d: 'Old pots go only to formal smelters, with a tracked chain of custody. They become car parts, never cookware.', Art: SmelterArt },
  { n: '05', t: 'Clean metal returns to local makers', d: 'We sell clean, food-grade ingot to local pot makers. Their craft survives. The lead does not.', Art: IngotArt },
];

const FAQ = [
  { q: 'Is my pot dangerous?', a: 'You can’t tell by looking. In a Ghana national study, 77% of household pots tested could leach dangerous lead. The only way to know is a test.', cite: 4 },
  { q: 'What does the test involve?', a: 'We rub a swab on the pot. It changes colour if lead is present. For a precise reading, we use a handheld XRF reader. It takes a few minutes and doesn’t damage the pot.' },
  { q: 'What happens to my old pot?', a: 'It never goes back into a kitchen. We send it to a formal smelter that turns it into industrial products such as car parts, and we log every kilo.' },
  { q: 'How much does it cost?', a: 'The test is free. If your pot fails, its weight becomes credit toward a certified pot, so you pay the difference. Exact prices will be set during the pilot.' },
];

function Journey() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  const [horizontal, setHorizontal] = useState(false);
  useEffect(() => {
    const m = window.matchMedia('(min-width: 900px)');
    const set = () => setHorizontal(m.matches && !prefersReducedMotion());
    set(); m.addEventListener('change', set);
    return () => m.removeEventListener('change', set);
  }, []);
  useEffect(() => {
    if (!horizontal) return;
    const st = ScrollTrigger.create({ trigger: wrap.current!, start: 'top top', end: 'bottom bottom', onUpdate: s => setP(s.progress) });
    return () => st.kill();
  }, [horizontal]);
  const shift = horizontal && track.current ? (track.current.scrollWidth - window.innerWidth) * p : 0;
  const active = Math.min(STEPS.length - 1, Math.round(p * (STEPS.length - 1)));

  const cards = STEPS.map(({ n, t, d, Art }, i) => (
    <li key={n} className={`bento surface-light flex shrink-0 flex-col p-8 md:p-10 ${horizontal ? 'w-[min(560px,70vw)] h-[min(620px,72svh)]' : 'w-full'} transition-[opacity,transform] duration-700`} style={horizontal ? { opacity: Math.abs(i - p * (STEPS.length - 1)) < 1.2 ? 1 : 0.45 } : undefined}>
      <div className="flex items-center justify-between">
        <span className="mono text-sm tx-molten">STEP {n}</span>
        {i === 2 && <Label tone="safe">Lead-safe</Label>}
      </div>
      <div className="my-6 grid flex-1 place-items-center rounded-[20px] bg-cream p-6"><Art className="max-h-[260px] w-full" /></div>
      <h3 className="display t-h3">{t}</h3>
      <p className="muted mt-3 text-[17px]">{d}</p>
    </li>
  ));

  if (!horizontal) return <ol className="wrap mt-16 grid gap-6 md:grid-cols-2">{cards}</ol>;
  return (
    <div ref={wrap} style={{ height: `${STEPS.length * 90}vh` }} className="relative mt-10">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <ol ref={track} className="flex gap-6 pl-[max(48px,calc((100vw-1440px)/2+48px))] pr-[20vw] will-change-transform" style={{ transform: `translate3d(${-shift}px,0,0)` }}>{cards}</ol>
        <div className="wrap mt-8 flex items-center gap-4" aria-hidden>
          {STEPS.map((s, i) => <span key={s.n} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? 'bg-molten' : 'bg-black/10'}`} />)}
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  usePageWorld('light');
  return (
    <Page title="How It Works · RECAST">
      <div className="world-light">
        <section className="pt-40 md:pt-52">
          <div className="wrap grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <Eyebrow className="tx-molten">How it works</Eyebrow>
              <RevealLines as="h1" lines={['Five steps.', 'One closed loop.']} className="display t-hero mt-5" />
            </div>
            <FadeIn className="md:col-span-4" delay={0.3}><p className="lede muted">A free test, a fair trade-in, a safe pot, and a metal supply that keeps lead out for good.</p></FadeIn>
          </div>
        </section>

        <Journey />

        <section className="section-sm" aria-labelledby="ss">
          <div className="wrap grid gap-6 md:grid-cols-12">
            <FadeIn className="md:col-span-7">
              <div className="bento surface-light h-full p-8 md:p-12">
                <Eyebrow className="muted">Stainless or aluminium?</Eyebrow>
                <h2 id="ss" className="display t-h2 mt-3">The right pot for the dish.</h2>
                <p className="mt-5 text-[17px] measure">Stainless steel leached far less lead than aluminium and brass cookware in testing.<Cite id={7} /> We offer stainless steel for acidic dishes like tomato stews and soups, and certified clean aluminium for everyday cooking, made by local makers.</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-cream p-5"><p className="font-semibold">Stainless steel</p><p className="muted text-[15px] mt-1">Best for acidic dishes. Lasts for years.</p></div>
                  <div className="rounded-2xl bg-cream p-5"><p className="font-semibold">Certified aluminium</p><p className="muted text-[15px] mt-1">Light and affordable. Cast locally from clean ingot, batch-tested.</p></div>
                </div>
              </div>
            </FadeIn>
            <FadeIn className="md:col-span-5" delay={0.1}>
              <div className="bento brushed relative h-full min-h-[320px] overflow-hidden p-8 text-bone md:p-12">
                <p className="eyebrow text-aluminium">The pot code</p>
                <p className="display t-h2 mt-3">Every certified pot has a code.</p>
                <p className="mt-4 text-aluminium">Check it in seconds to see its test result and maker.</p>
                <div className="mt-8"><Button to="/verify">Verify a pot <ArrowRight size={18} aria-hidden /></Button></div>
                <p className="mono absolute bottom-6 right-8 text-aluminium/60">RC-24-0001</p>
              </div>
            </FadeIn>
          </div>
        </section>

        <section className="section-sm pt-0" aria-labelledby="faq-h">
          <div className="wrap grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4"><Eyebrow className="muted">Questions</Eyebrow><h2 id="faq-h" className="display t-h1 mt-3">FAQ</h2></div>
            <div className="md:col-span-8 divide-y divide-black/10 border-y border-black/10">
              {FAQ.map(f => (
                <details key={f.q} className="group py-2">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[clamp(1.15rem,2vw,1.5rem)] font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-black/15 transition-transform duration-500 group-open:rotate-45 group-open:bg-molten group-open:border-molten" aria-hidden><Plus size={18} /></span>
                  </summary>
                  <p className="pb-6 pr-14 text-[17px] muted measure">{f.a}{f.cite ? <Cite id={f.cite} /> : null}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Page>
  );
}
