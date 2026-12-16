import { useRef, useState } from 'react';
import { BadgeCheck, Boxes, FlaskConical, Landmark, MapPin } from 'lucide-react';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { Cite, Eyebrow, FadeIn, Label, RevealLines } from '../components/ui';
import { SmartForm } from '../components/Form';

function Workshop({ clean }: { clean: boolean }) {
  const bg = clean ? '#F5F0E8' : '#1a1410';
  const line = clean ? '#111214' : '#6b625a';
  return (
    <svg viewBox="0 0 900 520" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <radialGradient id={`wsfire-${clean}`} cx=".3" cy=".75" r=".5"><stop offset="0" stopColor="#FF6A1A" stopOpacity={clean ? 0.25 : 0.55} /><stop offset="1" stopColor="#FF6A1A" stopOpacity="0" /></radialGradient>
        <linearGradient id={`ingot-${clean}`} x1="0" x2="1"><stop offset="0" stopColor="#b8bcc2" /><stop offset=".5" stopColor="#fff" /><stop offset="1" stopColor="#a2a7ae" /></linearGradient>
      </defs>
      <rect width="900" height="520" fill={bg} />
      <rect width="900" height="520" fill={`url(#wsfire-${clean})`} />
      {/* roof + window light */}
      <path d="M0 0 H900 V40 L450 0z" fill={clean ? '#ECE6DB' : '#0e0b09'} />
      {clean && <path d="M620 40 l120 0 l80 300 l-260 0z" fill="#fff" opacity=".5" />}
      {/* furnace */}
      <path d="M150 460 v-150 a90 90 0 0 1 180 0 v150z" fill={clean ? '#fff' : '#2b2420'} stroke={line} strokeWidth="3" />
      <path d="M190 460 v-80 a50 50 0 0 1 100 0 v80" fill="#111" />
      <path d="M205 460 q35 -90 70 0z" fill="#FF6A1A" /><path d="M220 460 q20 -50 40 0z" fill="#FFB347" />
      <rect x="215" y="120" width="50" height="110" fill={clean ? '#fff' : '#2b2420'} stroke={line} strokeWidth="3" />
      {/* smoke */}
      {!clean && [0, 1, 2, 3].map(i => <circle key={i} cx={240 + i * 40} cy={100 - i * 26} r={40 + i * 14} fill="#3a322c" opacity={0.55 - i * 0.1} />)}
      {/* materials pile */}
      {clean ? (
        <g transform="translate(420 380)">
          {[[0, 40], [110, 40], [55, 0], [165, 0], [220, 40]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}><path d="M0 40 L14 0 H96 L110 40 Z" fill={`url(#ingot-${clean})`} stroke="#111214" strokeWidth="2" /></g>
          ))}
          <text x="170" y="112" textAnchor="middle" fontFamily="JetBrains Mono Variable, monospace" fontSize="16" fill="#111214">CLEAN INGOT · BATCH TESTED</text>
        </g>
      ) : (
        <g transform="translate(420 360)" stroke="#6b625a" strokeWidth="2">
          <circle cx="40" cy="60" r="36" fill="#2b2420" /><circle cx="40" cy="60" r="12" fill="#1a1410" />
          <rect x="90" y="40" width="110" height="80" fill="#2b2420" />{[0, 1, 2, 3, 4, 5, 6].map(i => <path key={i} d={`M${100 + i * 14} 46 V114`} />)}
          <rect x="210" y="50" width="36" height="70" rx="6" fill="#2b2420" /><rect x="254" y="70" width="36" height="50" rx="6" fill="#2b2420" />
          <text x="150" y="150" textAnchor="middle" fontFamily="JetBrains Mono Variable, monospace" fontSize="16" fill="#8a7f75" stroke="none">MIXED SCRAP</text>
        </g>
      )}
      {/* finished pots */}
      <g transform="translate(660 170)">
        {[0, 1].map(i => (
          <g key={i} transform={`translate(${i * 110} 0) scale(.42)`}>
            <path d="M36 56 h168 l-10 92 a18 18 0 0 1 -18 16 H64 a18 18 0 0 1 -18 -16 z" fill={clean ? '#e3e5e8' : '#5b5f66'} stroke={line} strokeWidth="5" />
            <rect x="28" y="48" width="184" height="12" rx="6" fill={clean ? '#fff' : '#8d929a'} stroke={line} strokeWidth="5" />
            {clean && <g transform="translate(120 106)"><circle r="30" fill="#2FCB89" stroke="#111" strokeWidth="4" /><path d="M-12 0 l8 8 l16 -18" stroke="#111" strokeWidth="6" fill="none" /></g>}
            {!clean && [[80, 100], [150, 120], [110, 140]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="8" fill="#FF2E88" />)}
          </g>
        ))}
        <rect x="-10" y="70" width="230" height="10" rx="5" fill={clean ? '#D9D3C8' : '#3a322c'} />
      </g>
      {clean && (
        <g transform="translate(760 330) rotate(-10)">
          <circle r="62" fill="none" stroke="#127A50" strokeWidth="4" />
          <circle r="54" fill="none" stroke="#127A50" strokeWidth="1.5" />
          <text y="-8" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="22" fill="#127A50" letterSpacing="1">LEAD-SAFE</text>
          <text y="18" textAnchor="middle" fontFamily="JetBrains Mono Variable, monospace" fontSize="11" fill="#127A50">RECAST CERTIFIED</text>
        </g>
      )}
    </svg>
  );
}

/** ★ Before/after slider: keyboard via the range input, drag on the image. */
function BeforeAfter() {
  const [v, setV] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const drag = (e: React.PointerEvent) => {
    if (e.buttons !== 1 && e.pointerType === 'mouse') return;
    const r = box.current!.getBoundingClientRect();
    setV(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
  };
  return (
    <div>
      <div ref={box} className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-[28px] md:aspect-[16/9]" style={{ touchAction: 'pan-y' }}
        onPointerDown={e => { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); drag(e); }} onPointerMove={drag}>
        <div className="absolute inset-0"><Workshop clean /></div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}><Workshop clean={false} /></div>
        <div className="pointer-events-none absolute inset-y-0" style={{ left: `${v}%` }}>
          <div className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_20px_rgba(255,106,26,.8)]" />
          <div className="absolute top-1/2 -left-6 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-molten text-ink shadow-xl mono text-sm font-bold">⇆</div>
        </div>
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 mono text-xs text-bone">BEFORE · mixed scrap</span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/80 px-3 py-1 mono text-xs text-ink">AFTER · clean ingot</span>
      </div>
      <label className="mt-4 flex items-center gap-4 text-[15px]">
        <span className="muted shrink-0">Before</span>
        <input type="range" min={0} max={100} value={v} onChange={e => setV(+e.target.value)} className="w-full accent-[#C2410C]" aria-label="Compare the workshop before and after" aria-valuetext={`${Math.round(v)}% before`} />
        <span className="muted shrink-0">After</span>
      </label>
    </div>
  );
}

export default function PotMakers() {
  usePageWorld('light');
  return (
    <Page title="For Pot Makers · RECAST">
      <div className="world-light">
        <section className="pt-40 md:pt-52">
          <div className="wrap">
            <Eyebrow className="tx-molten">The Maker Programme</Eyebrow>
            <RevealLines as="h1" lines={['Your craft stays.', <span className="tx-molten">The lead goes.</span>]} className="display t-hero mt-5" />
            <FadeIn delay={0.3}><p className="lede muted mt-8 measure">Local pot makers aren’t the problem. Their scrap is. We supply clean, tested metal so you keep casting, keep your customers and meet the new rules.</p></FadeIn>
          </div>
        </section>

        <section className="section-sm" aria-label="Before and after">
          <div className="wrap">
            <BeforeAfter />
            <p className="caption muted mt-3">Illustration. Drag the handle or use the slider.</p>
          </div>
        </section>

        <section className="section-sm pt-0" aria-labelledby="ben-h">
          <div className="wrap">
            <h2 id="ben-h" className="display t-h1">What makers get</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-6">
              {[
                { I: Boxes, t: 'Clean ingot supply', d: 'Food-grade aluminium ingot, delivered. No more guessing what’s in the scrap.', span: 'md:col-span-3', cite: 6 },
                { I: FlaskConical, t: 'Batch testing', d: 'We test samples from every batch with a handheld XRF reader.', span: 'md:col-span-3' },
                { I: BadgeCheck, t: 'The Lead-Safe mark', d: 'A stamp customers can trust, with a code that links to the test result.', span: 'md:col-span-2' },
                { I: Landmark, t: 'Meet Ghana’s new standard', d: 'Help meeting Ghana’s first legal lead limit for aluminium cookware.', span: 'md:col-span-2', cite: 8 },
                { I: MapPin, t: 'A directory listing', d: 'Families and schools find certified makers near them.', span: 'md:col-span-2' },
              ].map(({ I, t, d, span, cite }, i) => (
                <FadeIn key={t} delay={i * 0.06} className={`bento surface-light card-lift p-8 ${span}`}>
                  <I size={30} strokeWidth={1.5} className="tx-molten" aria-hidden />
                  <h3 className="display t-h3 mt-5">{t}</h3>
                  <p className="muted mt-2 text-[17px]">{d}{cite ? <Cite id={cite} /> : null}</p>
                </FadeIn>
              ))}
            </div>
            <div className="mt-10 bento brushed p-8 text-bone md:p-12">
              <p className="eyebrow text-aluminium">Why clean metal, not cleaner scrap</p>
              <p className="display t-h2 mt-3 max-w-[26ch]">Researchers found that choosing “cleaner” scrap didn’t stop metals leaching.<Cite id={6} /></p>
              <p className="mt-4 text-aluminium measure">Our pilot starts in Suame Magazine, Kumasi: an artisan district with an estimated 200,000 workers.<Cite id={11} /></p>
            </div>
          </div>
        </section>

        <section id="apply" className="section-sm pt-0" aria-labelledby="apply-h">
          <div className="wrap grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="apply-h" className="display t-h1">Apply to join the pilot</h2>
              <p className="lede muted mt-4">We’re starting with 3 workshops in Kumasi.</p>
              <Label tone="warn" className="mt-4">Pilot target</Label>
            </div>
            <div className="lg:col-span-7">
              <SmartForm
                submitLabel="Apply to join"
                successTitle="Application received"
                successText="We’ll visit your workshop to talk about clean ingot and batch testing."
                fields={[
                  { name: 'name', label: 'Your name', required: true, autoComplete: 'name', half: true },
                  { name: 'workshop', label: 'Workshop name', required: true, half: true },
                  { name: 'location', label: 'Location', required: true, half: true, placeholder: 'e.g. Suame Magazine' },
                  { name: 'phone', label: 'Phone number', type: 'tel', required: true, autoComplete: 'tel', half: true },
                  { name: 'volume', label: 'Pots cast per week', type: 'select', options: ['Fewer than 20', '20–50', '50–100', 'More than 100'], half: true },
                  { name: 'notes', label: 'Anything else we should know?', type: 'textarea' },
                ]}
              />
            </div>
          </div>
        </section>
      </div>
    </Page>
  );
}
