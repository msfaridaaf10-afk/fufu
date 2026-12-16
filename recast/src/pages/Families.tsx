import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { Button, Cite, Eyebrow, FadeIn, Label, MorphNumber, RevealLines } from '../components/ui';
import { SmartForm } from '../components/Form';
import { FamilyArt, StallArt } from '../components/Illustrations';
import { EASE } from '../lib/motion';

const SIZES = [
  { id: 's', label: 'Small', note: 'Sauce pan', kg: 1.0, w: 0.55 },
  { id: 'm', label: 'Medium', note: 'Family pot', kg: 2.0, w: 0.72 },
  { id: 'l', label: 'Large', note: 'Big stew pot', kg: 3.5, w: 0.88 },
  { id: 'xl', label: 'Extra large', note: 'Party pot', kg: 5.0, w: 1 },
];
const RATE = 20; // illustrative GH₵ credit per kg

function PotWorth() {
  const [size, setSize] = useState<string | null>(null);
  const s = SIZES.find(x => x.id === size);
  const needle = s ? -70 + (s.kg / 5) * 140 : -70;
  return (
    <section className="section-sm" aria-labelledby="worth-h">
      <div className="wrap">
        <div className="bento surface-light overflow-hidden p-6 md:p-14">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <Eyebrow className="tx-molten">Try it</Eyebrow>
              <h2 id="worth-h" className="display t-h1 mt-3">What’s your pot worth?</h2>
              <p className="lede muted mt-4">Your old pot isn’t rubbish. It’s credit. Pick its size.</p>
              <fieldset className="mt-8">
                <legend className="sr-only">Pot size</legend>
                <div className="grid grid-cols-2 gap-3">
                  {SIZES.map(x => (
                    <label key={x.id} className={`cursor-pointer rounded-2xl border-2 p-4 transition-all duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-molten-deep ${size === x.id ? 'border-molten bg-molten/10' : 'border-black/10 hover:border-black/30'}`}>
                      <input type="radio" name="size" value={x.id} className="sr-only" checked={size === x.id} onChange={() => setSize(x.id)} />
                      <span className="block text-xl font-semibold">{x.label}</span>
                      <span className="block muted text-[15px]">{x.note} · about {x.kg} kg</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
            <div className="lg:col-span-7">
              <div className="relative mx-auto aspect-[4/3] max-w-[560px]">
                <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden>
                  {/* scale */}
                  <rect x="90" y="196" width="220" height="80" rx="18" fill="#111214" />
                  <rect x="60" y="180" width="280" height="18" rx="9" fill="#2A2C31" />
                  <circle cx="200" cy="240" r="30" fill="#F5F0E8" />
                  {Array.from({ length: 11 }).map((_, i) => { const a = (-70 + i * 14) * Math.PI / 180; return <line key={i} x1={200 + Math.sin(a) * 22} y1={240 - Math.cos(a) * 22} x2={200 + Math.sin(a) * 27} y2={240 - Math.cos(a) * 27} stroke="#111214" strokeWidth="1.5" />; })}
                  <motion.line x1="200" y1="240" x2="200" y2="216" stroke="#FF6A1A" strokeWidth="3" strokeLinecap="round" style={{ originX: '200px', originY: '240px' }} animate={{ rotate: needle }} transition={{ type: 'spring', stiffness: 60, damping: 9 }} />
                  <circle cx="200" cy="240" r="4" fill="#111214" />
                </svg>
                <AnimatePresence mode="popLayout">
                  {s && (
                    <motion.div key={s.id} className="absolute left-1/2 bottom-[40%]" style={{ width: `${s.w * 52}%`, x: '-50%' }}
                      initial={{ x: '120%', y: -80, rotate: 14, opacity: 0 }} animate={{ x: '-50%', y: 0, rotate: 0, opacity: 1 }} exit={{ x: '-260%', opacity: 0 }}
                      transition={{ duration: 0.8, ease: EASE }}>
                      <svg viewBox="0 0 240 170" className="w-full drop-shadow-xl" role="img" aria-label={`${s.label} pot on the scale`}>
                        <defs><linearGradient id="fw" x1="0" x2="1"><stop offset="0" stopColor="#8b9098" /><stop offset=".5" stopColor="#f2f3f5" /><stop offset="1" stopColor="#8b9098" /></linearGradient></defs>
                        <path d="M38 62 h-18 a8 8 0 0 0 0 16 h18 M202 62 h18 a8 8 0 0 1 0 16 h-18" stroke="#111214" strokeWidth="5" fill="none" />
                        <path d="M36 56 h168 l-10 92 a18 18 0 0 1 -18 16 H64 a18 18 0 0 1 -18 -16 z" fill="url(#fw)" stroke="#111214" strokeWidth="2" />
                        <rect x="28" y="48" width="184" height="12" rx="6" fill="#fff" stroke="#111214" strokeWidth="2" />
                      </svg>
                    </motion.div>
                  )}
                </AnimatePresence>
                {!s && <p className="absolute inset-x-0 top-[20%] text-center muted">Choose a size to weigh it</p>}
              </div>
              <div className="mt-4 text-center" aria-live="polite">
                <p className="muted text-[15px]">Estimated trade-in credit</p>
                <p className="display text-[clamp(3.5rem,8vw,6rem)] leading-none mt-1">GH₵ <MorphNumber value={s ? s.kg * RATE : 0} className="!font-[family-name:var(--font-display)]" /></p>
                <Label tone="warn" className="mt-4">Estimate — varies by weight</Label>
                <p className="caption muted mt-3 mx-auto max-w-sm">Illustrative rate of GH₵{RATE} per kg. Real credit is set by weighing your pot at the stall, and prices will be confirmed in the pilot.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Families() {
  usePageWorld('light');
  return (
    <Page title="For Families · RECAST">
      <div className="world-light">
        <section className="pt-40 md:pt-52">
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Eyebrow className="tx-molten">For families</Eyebrow>
              <RevealLines as="h1" lines={['Is your pot', 'safe? Let’s', 'find out. Free.']} className="display t-hero mt-5" />
              <FadeIn delay={0.3}>
                <p className="text-[clamp(1.25rem,2vw,1.6rem)] leading-snug mt-8 max-w-[30ch]">Bring your pot to a RECAST stall. We test it in minutes. If it has lead, swap it for a safe one.</p>
                <div className="mt-8 flex flex-wrap gap-3"><Button href="#book">Book a free pot test</Button></div>
              </FadeIn>
            </div>
            <FadeIn className="lg:col-span-5" delay={0.2}><FamilyArt className="w-full" title="A parent and child with a cooking pot" /></FadeIn>
          </div>
        </section>

        <section className="section-sm" aria-labelledby="three-h">
          <div className="wrap">
            <h2 id="three-h" className="sr-only">Three simple steps</h2>
            <ol className="grid gap-6 md:grid-cols-3">
              {[
                { n: '1', t: 'Bring your pot', d: 'Any aluminium pot. Clean or dirty, old or new.' },
                { n: '2', t: 'We test it, free', d: 'A swab and a handheld reader. A few minutes. No damage.' },
                { n: '3', t: 'Swap if it fails', d: 'Your old pot becomes credit toward a certified safe pot.' },
              ].map((x, i) => (
                <FadeIn as="li" key={x.n} delay={i * 0.08} className="bento surface-light p-8">
                  <span className="display text-6xl tx-molten">{x.n}</span>
                  <p className="display t-h3 mt-4">{x.t}</p>
                  <p className="text-[19px] mt-2">{x.d}</p>
                </FadeIn>
              ))}
            </ol>
            <p className="mt-8 text-[19px] max-w-2xl">Why test? In a Ghana national study, 3 in 4 household pots could leach dangerous lead.<Cite id={4} /></p>
          </div>
        </section>

        <PotWorth />

        <section id="book" className="section-sm scroll-mt-24" aria-labelledby="book-h">
          <div className="wrap grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow className="tx-molten">Book</Eyebrow>
              <h2 id="book-h" className="display t-h1 mt-3">Book a free pot test</h2>
              <p className="lede muted mt-4">Tell us where you are. We’ll call to confirm a time at the nearest stall.</p>
              <StallArt className="mt-10 w-full max-w-[420px]" title="A RECAST market stall with a ‘Free pot test’ sign" />
            </div>
            <div className="lg:col-span-7">
              <SmartForm
                submitLabel="Book my free test"
                successTitle="You’re booked in"
                successText="We’ll call you to confirm your time. Bring every pot you cook with."
                fields={[
                  { name: 'name', label: 'Your name', required: true, autoComplete: 'name', half: true },
                  { name: 'phone', label: 'Phone number', type: 'tel', required: true, autoComplete: 'tel', half: true, hint: 'We’ll call or text to confirm.' },
                  { name: 'area', label: 'Market or area', type: 'select', required: true, options: ['Suame Magazine', 'Kejetia Market', 'Adum', 'Bantama', 'Other part of Kumasi'], half: true },
                  { name: 'day', label: 'Preferred day', type: 'select', required: true, options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], half: true },
                ]}
              />
            </div>
          </div>
        </section>
      </div>
    </Page>
  );
}
