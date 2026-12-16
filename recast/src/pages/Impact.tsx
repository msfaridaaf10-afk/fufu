import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { Cite, CountUp, Eyebrow, FadeIn, Label, MorphNumber, RevealLines } from '../components/ui';
import { DotMap, project } from '../components/DotMap';
import { ASSUMPTIONS, TARGETS } from '../data/demo';
import { DOCUMENTED, GHANA, KUMASI } from '../data/geo';
import { EASE } from '../lib/motion';
import type { DotState } from '../three/Globe';

function Dashboard() {
  return (
    <section className="world-dark section-sm" aria-labelledby="dash-h">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow className="text-aluminium">Kumasi pilot · 12 months</Eyebrow>
            <h2 id="dash-h" className="display t-h1 mt-3">Pilot targets</h2>
          </div>
          <Label tone="warn" className="text-[13px]">Targets — not results yet</Label>
        </div>
        <div className="mt-10 grid gap-px overflow-hidden rounded-[24px] border border-steel bg-steel sm:grid-cols-2 lg:grid-cols-5">
          {TARGETS.map((t, i) => (
            <div key={t.label} className="bg-graphite p-6 md:p-8">
              <div className="flex items-center gap-2"><span className="relative flex size-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-molten opacity-60" /><span className="relative inline-flex size-2 rounded-full bg-molten" /></span><span className="mono text-xs text-aluminium">TARGET</span></div>
              <p className="mt-5 text-[clamp(2.2rem,3.6vw,3rem)] font-semibold leading-none"><CountUp to={t.value} suffix={t.suffix} duration={1.6 + i * 0.2} /></p>
              <p className="mt-3 text-aluminium text-[15px]">{t.label}</p>
              <div className="mt-5 h-1 rounded-full bg-steel" aria-hidden />
              <p className="mono mt-2 text-[11px] text-aluminium">0% achieved · pilot not started</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Calculator() {
  const [pots, setPots] = useState(5000);
  const A = ASSUMPTIONS;
  const kg = pots * A.kgPerPot;
  const households = pots / A.potsPerHousehold;
  const revenue = pots * A.marginPerPot + kg * (A.scrapMarginPerKg + A.resultsPayPerKg);
  // log slider 100 → 100,000
  const toSlider = (v: number) => Math.log10(v);
  const fromSlider = (s: number) => Math.round(Math.pow(10, s) / 50) * 50 || 100;
  return (
    <section className="section-sm" aria-labelledby="calc-h">
      <div className="wrap">
        <div className="bento surface-light p-6 md:p-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow className="tx-molten">Impact calculator</Eyebrow>
              <h2 id="calc-h" className="display t-h1 mt-3">Move the slider.</h2>
            </div>
            <Label tone="warn">Assumptions — to be validated in the pilot</Label>
          </div>
          <div className="mt-10">
            <label htmlFor="pots" className="flex items-baseline justify-between gap-4">
              <span className="text-[17px] font-semibold">Pots swapped</span>
              <span className="display text-[clamp(2.5rem,6vw,4.5rem)] leading-none"><MorphNumber value={pots} className="!font-[family-name:var(--font-display)]" /></span>
            </label>
            <input id="pots" type="range" min={2} max={5} step={0.01} value={toSlider(pots)} onChange={e => setPots(fromSlider(+e.target.value))}
              className="mt-4 w-full accent-[#C2410C]" aria-valuetext={`${pots.toLocaleString()} pots`} />
            <div className="mono mt-1 flex justify-between text-xs muted"><span>100</span><span>1,000</span><span>10,000</span><span>100,000</span></div>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3" aria-live="polite">
            {[
              { l: 'Leaded metal removed', v: kg, s: ' kg', tone: 'tx-safe' },
              { l: 'Households reached', v: households, s: '', tone: '' },
              { l: 'Estimated revenue', v: revenue, p: 'US$', s: '', tone: 'tx-molten' },
            ].map(x => (
              <div key={x.l} className="rounded-[20px] bg-cream p-6">
                <p className="muted text-[15px]">{x.l}</p>
                <p className={`mt-2 text-[clamp(2rem,4vw,3rem)] font-semibold leading-none ${x.tone}`}><MorphNumber value={x.v} prefix={x.p ?? ''} suffix={x.s} /></p>
              </div>
            ))}
          </div>
          <details className="mt-8 group">
            <summary className="cursor-pointer font-semibold text-[17px] list-none flex items-center gap-2 [&::-webkit-details-marker]:hidden"><span className="transition-transform group-open:rotate-90">›</span> Show every assumption</summary>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 text-[15px]">
              {[
                ['Average weight of a traded-in pot', `${A.kgPerPot} kg`],
                ['Pots swapped per household', `${A.potsPerHousehold}`],
                ['Margin per certified pot sold, after trade-in credit', `US$${A.marginPerPot.toFixed(2)}`],
                ['Scrap margin per kg sold to formal smelters', `US$${A.scrapMarginPerKg.toFixed(2)}`],
                ['Results-based funder payment per verified kg', `US$${A.resultsPayPerKg.toFixed(2)}`],
              ].map(([k, v]) => (
                <li key={k} className="flex justify-between gap-4 rounded-xl border border-black/10 p-4"><span>{k}<span className="block mono text-[11px] tx-molten mt-1">ASSUMPTION — TO BE VALIDATED IN THE PILOT</span></span><span className="mono font-semibold">{v}</span></li>
              ))}
            </ul>
            <p className="caption muted mt-4">Revenue = pots × margin per pot + kg × (scrap margin + funder payment). Not a forecast.</p>
          </details>
        </div>
      </div>
    </section>
  );
}

function ScaleToggle() {
  const [view, setView] = useState<'ghana' | 'global'>('ghana');
  const states: Record<string, DotState> = view === 'ghana' ? { [GHANA]: 'home' } : Object.fromEntries(DOCUMENTED.map(id => [id, id === GHANA ? 'home' : 'safe']));
  const [gx, gy] = project(KUMASI[0], KUMASI[1]);
  return (
    <section className="world-dark section-sm" aria-labelledby="scale-h">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow className="text-aluminium">From a city to the world</Eyebrow>
            <h2 id="scale-h" className="display t-h1 mt-3">Zoom out.</h2>
          </div>
          <div role="radiogroup" aria-label="Scenario" className="inline-flex rounded-full border border-steel bg-graphite p-1">
            {(['ghana', 'global'] as const).map(v => (
              <button key={v} role="radio" aria-checked={view === v} onClick={() => setView(v)} className={`rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors ${view === v ? 'bg-molten text-ink' : 'text-bone hover:text-molten'}`}>
                {v === 'ghana' ? 'Ghana pilot' : 'Global phases'}
              </button>
            ))}
          </div>
        </div>
        <div className="relative mt-10 aspect-[1000/420] overflow-hidden rounded-[24px] border border-steel bg-obsidian">
          <AnimatePresence initial={false}>
            <motion.div key={view} className="absolute inset-0"
              initial={{ opacity: 0, scale: view === 'global' ? 6 : 0.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: view === 'global' ? 0.4 : 6 }}
              transition={{ duration: 1.1, ease: EASE }} style={{ transformOrigin: view === 'global' ? `${gx / 10}% ${gy / 4.2}%` : '50% 50%' }}>
              {view === 'ghana' ? <CityMap /> : <DotMap states={states} pulse={[KUMASI]} title="World map: Ghana in orange, planned phase countries in green." className="h-full w-full" />}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-aluminium text-[15px]">{view === 'ghana' ? 'Kumasi: 3 maker workshops and 50 school kitchens, centred on Suame Magazine.' : 'Phases 2–4: West Africa, Latin America, South Asia.'}{view === 'ghana' && <Cite id={11} />}</p>
          <Label tone="warn">Illustrative scenario, not a forecast</Label>
        </div>
      </div>
    </section>
  );
}

function CityMap() {
  const schools = Array.from({ length: 50 }).map((_, i) => { const a = i * 2.4, r = 60 + (i * 37) % 150; return [500 + Math.cos(a) * r * 1.7, 210 + Math.sin(a) * r * 0.85]; });
  return (
    <svg viewBox="0 0 1000 420" className="h-full w-full" role="img" aria-label="Illustrative map of Kumasi: three maker workshops in Suame Magazine and 50 school kitchens around the city.">
      <rect width="1000" height="420" fill="#0E0F12" />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M0 ${30 * i + 10} Q500 ${30 * i + (i % 2 ? 40 : -20)} 1000 ${30 * i + 10}`} stroke="#1E2024" strokeWidth="1" fill="none" />)}
      {Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${50 * i} 0 Q${50 * i + 30} 210 ${50 * i - 20} 420`} stroke="#1E2024" strokeWidth="1" fill="none" />)}
      <path d="M120 380 C300 260 400 240 500 210 S760 120 920 40" stroke="#2A2C31" strokeWidth="6" fill="none" />
      <path d="M80 120 C300 180 600 230 960 300" stroke="#2A2C31" strokeWidth="4" fill="none" />
      <ellipse cx="470" cy="150" rx="90" ry="46" fill="#FF6A1A" opacity=".12" stroke="#FF6A1A" strokeDasharray="4 6" />
      <text x="470" y="96" textAnchor="middle" fill="#FFB347" fontFamily="JetBrains Mono Variable, monospace" fontSize="13">SUAME MAGAZINE</text>
      {schools.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="#2FCB89" opacity=".9" />)}
      {[[440, 150], [478, 140], [500, 164]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="9" fill="#FF6A1A" /><circle cx={x} cy={y} r="9" fill="none" stroke="#FF6A1A"><animate attributeName="r" from="9" to="24" dur="2s" begin={`${i * 0.5}s`} repeatCount="indefinite" /><animate attributeName="opacity" from="1" to="0" dur="2s" begin={`${i * 0.5}s`} repeatCount="indefinite" /></circle></g>)}
      <g fontFamily="Inter Variable, sans-serif" fontSize="14" fill="#ECE8E1">
        <circle cx="30" cy="392" r="6" fill="#FF6A1A" /><text x="44" y="397">Maker workshop (3)</text>
        <circle cx="210" cy="392" r="5" fill="#2FCB89" /><text x="224" y="397">School kitchen (50)</text>
      </g>
    </svg>
  );
}

export default function Impact() {
  usePageWorld('light');
  return (
    <Page title="Impact · RECAST">
      <div className="world-light">
        <section className="pt-40 md:pt-52 pb-16">
          <div className="wrap">
            <Eyebrow className="tx-molten">Impact</Eyebrow>
            <RevealLines as="h1" lines={['Measured in kilos.', 'Felt in classrooms.']} className="display t-hero mt-5" />
            <FadeIn delay={0.3}><p className="lede muted mt-8 measure">We count what we can verify: pots swapped, kilos removed, pots passing XRF. With health partners, we aim to track what matters most: children’s blood lead.</p></FadeIn>
          </div>
        </section>
      </div>
      <Dashboard />
      <div className="world-light"><Calculator /></div>
      <ScaleToggle />
      <div className="world-light">
        <section className="section-sm" aria-labelledby="measure-h">
          <div className="wrap grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4"><Eyebrow className="muted">How we measure</Eyebrow><h2 id="measure-h" className="display t-h1 mt-3">Four numbers.</h2></div>
            <ol className="md:col-span-8 grid gap-4 sm:grid-cols-2">
              {[
                ['Pots swapped', 'Counted at the stall, linked to a pot code.'],
                ['Kg removed', 'Weighed at the stall and again at the smelter.'],
                ['% of certified pots passing XRF', 'Random checks on every maker batch.'],
                ['Children’s blood lead levels', 'With health partners, before and after.'],
              ].map(([t, d], i) => (
                <li key={t} className="bento surface-light p-6"><span className="mono text-sm tx-molten">0{i + 1}</span><p className="display t-h3 mt-3">{t}</p><p className="muted mt-2 text-[16px]">{d}</p></li>
              ))}
            </ol>
          </div>
        </section>
        <section className="section-sm pt-0" aria-labelledby="proof-h">
          <div className="wrap">
            <div className="bento overflow-hidden bg-ink p-8 text-bone md:p-14">
              <div className="grid gap-10 md:grid-cols-12 md:items-center">
                <div className="md:col-span-5">
                  <p className="eyebrow text-amber">Proof it works</p>
                  <h2 id="proof-h" className="display t-h1 mt-3">Bangladesh did it with turmeric.</h2>
                </div>
                <div className="md:col-span-7">
                  <p className="display text-[clamp(5rem,14vw,10rem)] leading-none text-molten-grad">−30%</p>
                  <p className="mt-4 text-[18px] measure">When lead was taken out of turmeric in Bangladesh, test subjects’ blood lead fell by about 30% on average.<Cite id={10} /> Remove the source, and levels fall. That’s the RECAST bet.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Page>
  );
}
