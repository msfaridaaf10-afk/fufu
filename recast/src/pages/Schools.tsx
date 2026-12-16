import { useEffect, useRef, useState } from 'react';
import { ClipboardCheck, PackageCheck, Award } from 'lucide-react';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { Button, Cite, Eyebrow, FadeIn, Label, RevealLines } from '../components/ui';
import { SmartForm } from '../components/Form';
import { ScrollTrigger } from '../lib/motion';

const POTS = 12;

/** ★ An illustrated school kitchen whose pots flip from pink to green as you scroll. */
function Kitchen({ flipped }: { flipped: number }) {
  const spots = Array.from({ length: POTS }).map((_, i) => {
    const row = i < 4 ? 0 : i < 8 ? 1 : 2;
    const col = i % 4;
    return { x: 120 + col * 170 + (row === 2 ? 40 : 0), y: [150, 300, 470][row], big: row === 2 };
  });
  return (
    <svg viewBox="0 0 860 600" className="w-full" role="img" aria-label={`A school kitchen with ${POTS} pots. ${flipped} are certified lead-safe (green), ${POTS - flipped} still test positive for lead (pink).`}>
      <rect width="860" height="600" rx="32" fill="#FFFFFF" />
      <rect x="0" y="0" width="860" height="80" rx="32" fill="#ECE6DB" />
      <text x="40" y="52" fontFamily="Anton, Impact, sans-serif" fontSize="26" fill="#111214" letterSpacing="1">SCHOOL KITCHEN · SAMPLE AUDIT</text>
      <g transform="translate(700 22)"><rect width="120" height="40" rx="20" fill={flipped === POTS ? '#2FCB89' : '#F5F0E8'} stroke="#111214" strokeWidth="1.5" /><text x="60" y="26" textAnchor="middle" fontFamily="JetBrains Mono Variable, monospace" fontSize="16" fontWeight="700" fill="#111214">{flipped}/{POTS} SAFE</text></g>
      {/* shelves and stove */}
      <rect x="60" y="210" width="740" height="10" rx="5" fill="#D9D3C8" />
      <rect x="60" y="360" width="740" height="10" rx="5" fill="#D9D3C8" />
      <rect x="60" y="530" width="740" height="40" rx="10" fill="#111214" />
      {[200, 370, 540, 710].map(x => <g key={x}><ellipse cx={x - 40} cy="530" rx="50" ry="6" fill="#FF6A1A" opacity=".5" /></g>)}
      {spots.map((s, i) => {
        const safe = i < flipped;
        const w = s.big ? 130 : 100, h = s.big ? 70 : 54;
        return (
          <g key={i} transform={`translate(${s.x - w / 2} ${s.y - h})`} style={{ transition: 'all .6s' }}>
            <ellipse cx={w / 2} cy={h / 2} rx={w * 0.75} ry={h} fill={safe ? '#2FCB89' : '#FF2E88'} opacity=".16" style={{ transition: 'fill .6s' }} />
            <path d={`M4 8 h${w - 8} l-6 ${h - 12} a8 8 0 0 1 -8 6 H18 a8 8 0 0 1 -8 -6 z`} fill="#d5d8dc" stroke="#111214" strokeWidth="2" />
            <rect x="0" y="2" width={w} height="9" rx="4.5" fill="#fff" stroke="#111214" strokeWidth="2" />
            <g transform={`translate(${w / 2} ${h / 2 + 4})`}>
              <circle r="13" fill={safe ? '#2FCB89' : '#FF2E88'} style={{ transition: 'fill .6s' }} />
              {safe ? <path d="M-6 0 l4 4 l8 -9" stroke="#111214" strokeWidth="3" fill="none" /> : <text y="5" textAnchor="middle" fontFamily="JetBrains Mono Variable, monospace" fontSize="12" fontWeight="700" fill="#111214">Pb</text>}
            </g>
          </g>
        );
      })}
    </svg>
  );
}

export default function Schools() {
  usePageWorld('light');
  const wrap = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(0);
  useEffect(() => {
    const st = ScrollTrigger.create({ trigger: wrap.current!, start: 'top 20%', end: 'bottom 80%', onUpdate: s => setFlipped(Math.round(s.progress * POTS)) });
    return () => st.kill();
  }, []);
  return (
    <Page title="For Schools · RECAST">
      <div className="world-light">
        <section className="pt-40 md:pt-52">
          <div className="wrap max-w-5xl">
            <Eyebrow className="tx-molten">For schools</Eyebrow>
            <RevealLines as="h1" lines={['Hundreds of meals.', 'One pot at a time.']} className="display t-hero mt-5" />
            <FadeIn delay={0.3}><p className="lede muted mt-8 measure">A school kitchen cooks for hundreds of children every day. If its pots leach lead, every one of them eats it. We make the whole kitchen safe in one visit.</p></FadeIn>
          </div>
        </section>

        <section ref={wrap} className="relative mt-10" style={{ height: '260vh' }} aria-label="A kitchen audit, pot by pot">
          <div className="sticky top-[10svh] wrap">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4">
                <p className="mono text-sm muted">Kitchen audit in progress</p>
                <p className="display text-[clamp(4rem,10vw,8rem)] leading-none mt-2"><span className="tx-safe">{flipped}</span><span className="text-black/20">/{POTS}</span></p>
                <p className="text-[17px] mt-3">pots certified lead-safe</p>
                <Label className="mt-5">Illustration · sample kitchen</Label>
              </div>
              <div className="lg:col-span-8 rounded-[32px] shadow-[0_40px_80px_-40px_rgba(17,18,20,.35)]"><Kitchen flipped={flipped} /></div>
            </div>
          </div>
        </section>

        <section className="section-sm" aria-labelledby="offer-h">
          <div className="wrap">
            <Eyebrow className="muted">The offer</Eyebrow>
            <h2 id="offer-h" className="display t-h1 mt-3">Everything a school kitchen needs.</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                { I: ClipboardCheck, t: 'Full kitchen audit', d: 'We test every pot, ladle and basin in your kitchen and give you a written report.' },
                { I: PackageCheck, t: 'Bulk certified replacement', d: 'Failed pots are traded in by weight. Certified pots arrive in bulk, at institutional prices.' },
                { I: Award, t: 'A certificate to display', d: 'A Lead-Safe Kitchen certificate for your wall, with a code parents can check.' },
              ].map(({ I, t, d }, i) => (
                <FadeIn key={t} delay={i * 0.08} className="bento surface-light card-lift p-8">
                  <I size={32} strokeWidth={1.5} className="tx-molten" aria-hidden />
                  <h3 className="display t-h3 mt-6">{t}</h3>
                  <p className="muted mt-3 text-[17px]">{d}</p>
                </FadeIn>
              ))}
            </div>
            <p className="mt-10 text-[17px] max-w-2xl">Our Kumasi pilot aims to certify 50 school kitchens. Ghana has now published its first legal lead limit for aluminium cookware.<Cite id={8} /></p>
            <Label tone="warn" className="mt-4">Pilot target, not a result</Label>
          </div>
        </section>

        <section id="audit" className="section-sm pt-0" aria-labelledby="audit-h">
          <div className="wrap grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="audit-h" className="display t-h1">Request a kitchen audit</h2>
              <p className="lede muted mt-4">Free for schools in the Kumasi pilot.</p>
              <div className="mt-8"><Button to="/verify" variant="ghost">See a sample certificate</Button></div>
            </div>
            <div className="lg:col-span-7">
              <SmartForm
                submitLabel="Request audit"
                successTitle="Request received"
                successText="We’ll contact you to plan a visit that fits around meal times."
                fields={[
                  { name: 'school', label: 'School name', required: true, half: true },
                  { name: 'town', label: 'Town or district', required: true, half: true },
                  { name: 'contact', label: 'Contact name', required: true, autoComplete: 'name', half: true },
                  { name: 'role', label: 'Your role', type: 'select', required: true, options: ['Head teacher', 'Kitchen manager', 'Teacher', 'Parent / PTA', 'Other'], half: true },
                  { name: 'phone', label: 'Phone number', type: 'tel', required: true, autoComplete: 'tel', half: true },
                  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', half: true },
                  { name: 'meals', label: 'Meals served per day', type: 'number', half: true },
                ]}
              />
            </div>
          </div>
        </section>
      </div>
    </Page>
  );
}
