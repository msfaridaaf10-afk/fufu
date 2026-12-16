import { motion } from 'framer-motion';
import { ArrowRight, Check, FlaskConical, Store, Boxes, Truck, BadgeCheck } from 'lucide-react';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { Button, Cite, CountUp, Eyebrow, FadeIn, Label, RevealLines } from '../components/ui';
import { prefersReducedMotion } from '../lib/motion';

const loop = (d: number, delay = 0) => (prefersReducedMotion() ? { duration: 0 } : { duration: d, repeat: Infinity, ease: 'linear' as const, delay });

function ScrapAnim() {
  return (
    <div className="relative h-28 overflow-hidden" aria-hidden>
      <div className="absolute bottom-6 left-0 right-16 h-1.5 rounded-full bg-steel" />
      {[0, 1, 2].map(i => (
        <motion.div key={i} className="absolute bottom-8 h-8 w-12 rounded-b-xl rounded-t-sm bg-[#6b6f76]" initial={{ x: -60 }} animate={{ x: [-60, 260] }} transition={loop(4, i * 1.33)}>
          <span className="absolute left-2 top-2 size-1.5 rounded-full bg-lead" /><span className="absolute right-3 top-4 size-1.5 rounded-full bg-lead" />
        </motion.div>
      ))}
      <div className="absolute bottom-2 right-0 h-20 w-16 rounded-t-[32px] bg-steel"><div className="absolute bottom-0 left-1/2 h-10 w-8 -translate-x-1/2 rounded-t-full bg-molten/80" /></div>
    </div>
  );
}
function IngotAnim() {
  return (
    <div className="relative flex h-28 items-end justify-center gap-2" aria-hidden>
      {[0, 1, 2, 3].map(i => (
        <motion.div key={i} className="h-7 w-16 brushed-light rounded-md border border-black/20" initial={{ y: -60, opacity: 0 }} animate={{ y: [-60, 0, 0, 0], opacity: [0, 1, 1, 0] }} transition={{ ...loop(4, i * 0.35), times: [0, 0.2, 0.85, 1] }} />
      ))}
    </div>
  );
}
function PotsAnim() {
  return (
    <div className="grid h-28 grid-cols-6 content-end gap-2" aria-hidden>
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div key={i} className="relative h-8 rounded-b-xl rounded-t-sm bg-[#d5d8dc] border border-black/20" initial={{ scale: 0 }} animate={{ scale: [0, 1, 1, 0] }} transition={{ ...loop(5, i * 0.12), times: [0, 0.15, 0.85, 1] }}>
          <span className="absolute left-1/2 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-certified" />
        </motion.div>
      ))}
    </div>
  );
}
function ResultsAnim() {
  return (
    <div className="flex h-28 items-end justify-between" aria-hidden>
      <div>
        <p className="mono text-xs text-aluminium">VERIFIED KG REMOVED · DEMO</p>
        <p className="mono text-5xl font-semibold text-certified"><CountUp to={1284} duration={3} /><span className="text-xl text-aluminium"> kg</span></p>
      </div>
      <motion.div className="grid size-14 place-items-center rounded-full bg-certified/15 text-certified" animate={prefersReducedMotion() ? undefined : { scale: [1, 1.12, 1] }} transition={{ duration: 2, repeat: Infinity }}><Check size={26} /></motion.div>
    </div>
  );
}

const STREAMS = [
  { t: 'Recovered metal to smelters and companies', d: 'Poisoned pots are sold by weight to formal smelters and to companies that use recycled metal in industrial products such as car parts. For them it is traceable, recycled metal with a sustainability story they can market.', A: ScrapAnim, span: 'md:col-span-7', dark: true },
  { t: 'Clean ingot sales', d: 'Food-grade aluminium ingot, sold to local pot makers.', A: IngotAnim, span: 'md:col-span-5', dark: false },
  { t: 'Bulk certified pots for institutions', d: 'Schools, clinics and canteens replace whole kitchens at once.', A: PotsAnim, span: 'md:col-span-5', dark: false },
  { t: 'Results-based funder payments', d: 'Funders pay per kg of lead-contaminated metal removed, verified by XRF and logged in the RECAST registry.', A: ResultsAnim, span: 'md:col-span-7', dark: true },
];

export default function Partners() {
  usePageWorld('light');
  return (
    <Page title="For Funders & Partners · RECAST">
      <div className="world-light">
        <section className="pt-40 md:pt-52">
          <div className="wrap grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <Eyebrow className="tx-molten">For funders & partners</Eyebrow>
              <RevealLines as="h1" lines={['Pay for results.', 'Per kilo of lead', 'removed.']} className="display t-hero mt-5" />
            </div>
            <FadeIn className="md:col-span-4" delay={0.3}>
              <p className="lede muted">Every kilo is weighed, tested with a handheld XRF reader and logged in the RECAST registry. You fund outcomes, not activity.</p>
            </FadeIn>
          </div>
        </section>

        <section className="section-sm" aria-labelledby="rev-h">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="rev-h" className="display t-h1">Four revenue streams</h2>
              <Label tone="warn">Model · to be validated in the pilot</Label>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-12">
              {STREAMS.map(({ t, d, A, span, dark }, i) => (
                <FadeIn key={t} delay={i * 0.06} className={span}>
                  <article className={`bento card-lift flex h-full min-h-[320px] flex-col justify-between p-8 md:p-10 ${dark ? 'world-dark surface-dark on-dark' : 'surface-light'}`}>
                    <div className="flex items-start justify-between gap-4">
                      <span className="mono text-sm tx-molten">0{i + 1}</span>
                    </div>
                    <A />
                    <div>
                      <h3 className="display t-h3">{t}</h3>
                      <p className="muted mt-2 text-[17px]">{d}</p>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section className="section-sm pt-0" aria-labelledby="cost-h">
          <div className="wrap grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <Eyebrow className="muted">Where the money goes</Eyebrow>
              <h2 id="cost-h" className="display t-h1 mt-3">Main costs</h2>
            </div>
            <ul className="md:col-span-8 grid gap-4 sm:grid-cols-2">
              {[
                { I: FlaskConical, t: 'Testing kits and XRF readers' },
                { I: Store, t: 'Stall staff' },
                { I: Boxes, t: 'Clean ingot stock' },
                { I: Truck, t: 'Transport to smelters and makers' },
                { I: BadgeCheck, t: 'Certification and batch testing' },
              ].map(({ I, t }) => (
                <li key={t} className="flex items-center gap-4 rounded-2xl bg-white p-5"><I size={24} strokeWidth={1.5} className="tx-molten shrink-0" aria-hidden />{t}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="world-dark section-sm" aria-labelledby="land-h">
          <div className="wrap">
            <Eyebrow className="text-aluminium">The funding landscape</Eyebrow>
            <h2 id="land-h" className="display t-h1 mt-3 max-w-[18ch]">Money is moving toward lead.</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="bento surface-dark p-8 md:p-10">
                <p className="display text-[clamp(3rem,7vw,5.5rem)] leading-none text-molten-grad">US$150M</p>
                <p className="mt-4 text-[17px]">The Partnership for a Lead-Free Future: an initial US$150 million for lead mitigation in developing countries, through 2030.<Cite id={9} /></p>
              </div>
              <div className="bento surface-dark p-8 md:p-10">
                <p className="display text-[clamp(3rem,7vw,5.5rem)] leading-none text-molten-grad">500M</p>
                <p className="mt-4 text-[17px]">children: Pure Earth’s goal to protect from lead by 2033, working with governments in 20+ countries.<Cite id={14} /></p>
              </div>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-12">
              <div className="md:col-span-4">
                <h3 className="display t-h2">Partners we aim to work with</h3>
                <p className="mt-3 text-aluminium text-[15px]">We haven’t partnered with these organisations yet. They are who we plan to approach.</p>
              </div>
              <ul className="md:col-span-8 grid gap-3 sm:grid-cols-2">
                {['Pure Earth Ghana', 'Ghana Health Service', 'Ghana Standards Authority', 'Pot makers’ associations', 'Formal smelters'].map(n => (
                  <li key={n} className="rounded-2xl border border-steel px-5 py-4 text-[17px]">{n}</li>
                ))}
              </ul>
            </div>
            <div className="mt-16 flex flex-wrap gap-3">
              <Button to="/contact">Talk to us about funding <ArrowRight size={18} aria-hidden /></Button>
              <Button to="/impact" variant="ghost" className="on-dark">See the impact model</Button>
            </div>
          </div>
        </section>
      </div>
    </Page>
  );
}
