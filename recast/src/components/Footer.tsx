import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Logo } from './Logo';

export const VISION = 'Starting in Ghana. Built for every kitchen where lead hides in the pot.';
export const FOOTNOTE = 'Statistics link to original sources. Stories marked \u2018illustrative\u2019 are composites. Financial figures are pilot assumptions.';

const MAP = [
  { h: 'The story', l: [['/the-problem', 'The Problem'], ['/how-it-works', 'How It Works'], ['/impact', 'Impact'], ['/global', 'Where we\u2019re going']] },
  { h: 'Who we serve', l: [['/families', 'Families'], ['/schools', 'Schools'], ['/pot-makers', 'Pot Makers'], ['/partners', 'Funders & Partners']] },
  { h: 'RECAST', l: [['/verify', 'Verify a pot'], ['/research', 'Research'], ['/about', 'About'], ['/contact', 'Contact']] },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'err' | 'ok'>('idle');
  return (
    <footer className="world-dark relative overflow-hidden border-t border-steel" aria-labelledby="footer-title">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-molten/10 blur-[120px]" />
      <div className="wrap relative pt-24 pb-10">
        <h2 id="footer-title" className="display text-[clamp(3.6rem,12vw,11rem)] leading-[.86]">
          Pot for pot.<br /><span className="text-molten-grad">Lead out.</span>
        </h2>
        <p className="lede text-aluminium mt-8 measure">{VISION}</p>

        <div className="mt-20 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo size={34} />
            <form
              className="mt-8 max-w-md"
              noValidate
              onSubmit={e => { e.preventDefault(); setState(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'ok' : 'err'); }}
            >
              <label htmlFor="news" className="block text-[15px] font-semibold">Get pilot updates</label>
              {state === 'ok' ? (
                <p role="status" className="mt-3 flex items-center gap-2 text-certified"><Check size={18} aria-hidden /> Thanks. We’ll write when the pilot starts. (Demo: nothing sent.)</p>
              ) : (
                <>
                  <div className={`mt-3 flex rounded-full border bg-graphite p-1.5 transition-colors focus-within:border-molten ${state === 'err' ? 'border-[#FF8A8E]' : 'border-steel'}`}>
                    <input id="news" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"
                      className="min-w-0 flex-1 bg-transparent px-4 text-bone outline-none placeholder:text-aluminium/70" aria-invalid={state === 'err' || undefined} aria-describedby={state === 'err' ? 'news-err' : undefined} />
                    <button className="btn btn-primary btn-sm" aria-label="Subscribe"><ArrowRight size={18} aria-hidden /></button>
                  </div>
                  {state === 'err' && <p id="news-err" className="mt-2 text-sm text-[#FF8A8E]">Please enter a valid email address.</p>}
                </>
              )}
            </form>
          </div>
          {MAP.map(col => (
            <nav key={col.h} className="md:col-span-2" aria-label={col.h}>
              <p className="eyebrow text-aluminium">{col.h}</p>
              <ul className="mt-4 space-y-2.5">
                {col.l.map(([to, label]) => <li key={to}><Link to={to} className="link-pour">{label}</Link></li>)}
              </ul>
            </nav>
          ))}
          <div className="md:col-span-1 md:text-right md:-ml-6">
            <p className="eyebrow text-aluminium">Judges</p>
            <Link to="/pitch" className="link-pour mt-4 inline-block whitespace-nowrap text-molten">For judges →</Link>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-steel pt-8 text-sm text-aluminium md:flex-row md:items-start md:justify-between">
          <p className="max-w-2xl">{FOOTNOTE}</p>
          <p className="mono text-xs md:text-right">BBA Future Leaders Challenge 2026–2027 · Abu Dhabi University</p>
        </div>
      </div>
    </footer>
  );
}
