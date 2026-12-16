import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollTrigger, EASE } from '../lib/motion';

export const LOOP = [
  { short: 'Poisoned pot', title: 'A poisoned pot', text: 'An everyday pot cast from mixed scrap. It looks normal. It leaches lead into every meal.', color: '#FF2E88' },
  { short: 'RECAST Exchange', title: 'The RECAST Exchange', text: 'A free swab test, confirmed with a handheld XRF reader. Results in minutes, at a market stall or school.', color: '#FF6A1A' },
  { short: 'Certified pot', title: 'A certified pot for the family', text: 'The family takes home a certified lead-safe pot. Their old pot counts as credit toward it.', color: '#2FCB89' },
  { short: 'Formal smelter', title: 'Old metal to a formal smelter', text: 'Poisoned pots never go back to a backyard furnace. They go to formal smelters, with a tracked chain of custody.', color: '#FF6A1A' },
  { short: 'Car parts, never food', title: 'Car parts, never food', text: 'The leaded metal becomes industrial products like car parts. It never touches food again.', color: '#A8ADB5' },
  { short: 'Clean ingot', title: 'Clean ingot to local makers', text: 'We sell clean, food-grade aluminium ingot to local pot makers, so their craft survives.', color: '#FF6A1A' },
  { short: 'Lead-Safe pots', title: 'Certified Lead-Safe pots, back to kitchens', text: 'Makers cast pots from clean metal, batch-tested and stamped Lead-Safe. The loop closes.', color: '#2FCB89' },
];

/** ★ The Loop: a scroll-driven circular diagram. onProgress drives the page's dark→light shift. */
export function Loop({ onProgress }: { onProgress?: (p: number) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: wrap.current!, start: 'top top', end: 'bottom bottom',
      onUpdate: s => { setP(s.progress); onProgress?.(s.progress); },
    });
    return () => st.kill();
  }, [onProgress]);

  const n = LOOP.length;
  const active = Math.min(n - 1, Math.floor(p * n * 1.02));
  const R = 220, C = 320;
  const pos = (i: number) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; return [C + R * Math.cos(a), C + R * Math.sin(a), a] as const; };
  const circ = 2 * Math.PI * R;
  const drawn = Math.min(1, p * 1.02);
  const t = p; // 0 dark → 1 light
  const lightish = t > 0.5;

  return (
    <div ref={wrap} className="relative" style={{ height: `${n * 70 + 60}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="wrap grid w-full items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4 order-2 lg:order-1">
            <p className="eyebrow" style={{ color: lightish ? '#5E6269' : '#A8ADB5' }}>The loop · one diagram</p>
            <h2 className="display t-h1 mt-3">Pot for pot.<br />Lead out.</h2>
            <div className="mt-6 min-h-[190px]" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease: EASE }}>
                  <p className="mono text-sm" style={{ color: lightish ? '#5E6269' : '#A8ADB5' }}>Step {active + 1} of {n}</p>
                  <h3 className="display t-h3 mt-2">{LOOP[active].title}</h3>
                  <p className="mt-3 measure text-[17px]">{LOOP[active].text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="lg:col-span-8 order-1 lg:order-2">
            <svg viewBox="-130 0 900 640" className="mx-auto w-full max-w-[min(860px,calc(85svh*1.4))]" role="img" aria-label="The RECAST loop: poisoned pot, RECAST Exchange, certified pot for the family, formal smelter, car parts never food, clean ingot to pot makers, certified Lead-Safe pots back to kitchens.">
              <defs>
                <linearGradient id="loopgrad" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#FF2E88" /><stop offset=".5" stopColor="#FF6A1A" /><stop offset="1" stopColor="#2FCB89" /></linearGradient>
                <filter id="loopglow"><feGaussianBlur stdDeviation="6" /></filter>
              </defs>
              <circle cx={C} cy={C} r={R} fill="none" stroke={lightish ? '#D9D3C8' : '#2A2C31'} strokeWidth="2" strokeDasharray="4 8" />
              <circle cx={C} cy={C} r={R} fill="none" stroke="url(#loopgrad)" strokeWidth="4" strokeLinecap="round"
                strokeDasharray={circ} strokeDashoffset={circ * (1 - drawn)} transform={`rotate(-90 ${C} ${C})`} />
              <circle cx={C} cy={C} r={R} fill="none" stroke="url(#loopgrad)" strokeWidth="10" opacity={0.35 * (1 - t)} filter="url(#loopglow)"
                strokeDasharray={circ} strokeDashoffset={circ * (1 - drawn)} transform={`rotate(-90 ${C} ${C})`} />
              {/* centre */}
              <text x={C} y={C - 6} textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="58" fill="currentColor" letterSpacing="-1">RECAST</text>
              <text x={C} y={C + 30} textAnchor="middle" fontFamily="JetBrains Mono Variable, monospace" fontSize="15" fill={lightish ? '#5E6269' : '#A8ADB5'}>a closed metal loop</text>
              {LOOP.map((s, i) => {
                const [x, y, a] = pos(i);
                const on = i <= active;
                const cur = i === active;
                const lx = C + (R + 46) * Math.cos(a), ly = C + (R + 46) * Math.sin(a);
                const anchor = Math.abs(Math.cos(a)) < 0.25 ? 'middle' : Math.cos(a) > 0 ? 'start' : 'end';
                return (
                  <g key={i}>
                    {cur && <circle cx={x} cy={y} r="34" fill={s.color} opacity=".25"><animate attributeName="r" values="28;40;28" dur="2.4s" repeatCount="indefinite" /></circle>}
                    <circle cx={x} cy={y} r={cur ? 26 : 20} fill={on ? s.color : lightish ? '#fff' : '#16171A'} stroke={on ? s.color : lightish ? '#D9D3C8' : '#2A2C31'} strokeWidth="2" style={{ transition: 'all .6s cubic-bezier(.16,1,.3,1)' }} />
                    <text x={x} y={y + 6} textAnchor="middle" fontFamily="JetBrains Mono Variable, monospace" fontWeight="700" fontSize="17" fill={on ? '#0A0A0B' : lightish ? '#5E6269' : '#A8ADB5'}>{i + 1}</text>
                    <text x={lx} y={ly + 6} textAnchor={anchor} fontFamily="Inter Variable, sans-serif" fontWeight={cur ? 700 : 500} fontSize="17" fill="currentColor" opacity={on ? 1 : 0.55} className="hidden sm:block">{s.short}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
      <ol className="sr-only">{LOOP.map(s => <li key={s.title}>{s.title}: {s.text}</li>)}</ol>
    </div>
  );
}
