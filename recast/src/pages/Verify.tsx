import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, AlertTriangle } from 'lucide-react';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { Button, Eyebrow, RevealLines } from '../components/ui';
import { CERTS, type Cert } from '../data/demo';
import { EASE, prefersReducedMotion } from '../lib/motion';

function Certificate({ c }: { c: Cert }) {
  const reduced = prefersReducedMotion();
  return (
    <div className="relative mx-auto max-w-[760px]">
      {/* printer slot */}
      <div className="relative z-10 mx-auto h-5 w-[104%] -translate-x-[2%] rounded-full bg-ink shadow-[0_8px_20px_rgba(0,0,0,.35)]" aria-hidden />
      <motion.article
        className="relative -mt-2.5 overflow-hidden rounded-b-[20px] bg-paper text-ink shadow-[0_40px_80px_-40px_rgba(17,18,20,.45)]"
        initial={reduced ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)', y: -40 }}
        animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)', y: 0 }}
        transition={{ duration: 1.6, ease: [0.45, 0, 0.2, 1] }}
        aria-label={`Certificate for pot ${c.code}`}
      >
        <div className="absolute inset-0 opacity-[.5]" style={{ background: 'repeating-linear-gradient(0deg, transparent 0 22px, rgba(17,18,20,.035) 22px 23px)' }} aria-hidden />
        <div className="relative p-8 md:p-12">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-dashed border-black/15 pb-6">
            <div>
              <p className="mono text-xs tracking-[.2em] text-stone">RECAST · CERTIFICATE OF TESTING</p>
              <p className="display text-4xl md:text-5xl mt-2">{c.code}</p>
            </div>
            <span className="rounded-full border border-molten-deep/50 px-3 py-1 mono text-[11px] tracking-[.14em] text-molten-deep">DEMO · SAMPLE</span>
          </div>
          <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {[
              ['Maker', c.maker], ['Area', c.area], ['Batch', c.batch], ['Test date', c.testDate], ['Pot', c.potType], ['Tested at', c.tester],
            ].map(([k, v]) => (
              <div key={k}><dt className="mono text-[11px] tracking-[.16em] text-stone uppercase">{k}</dt><dd className="mt-1 text-[17px] font-semibold">{v}</dd></div>
            ))}
            <div className="sm:col-span-2 rounded-2xl bg-cream p-5">
              <dt className="mono text-[11px] tracking-[.16em] text-stone uppercase">XRF lead reading</dt>
              <dd className="mt-1 mono text-2xl font-semibold text-certified-deep">Pb · {c.xrfPb}</dd>
            </div>
          </dl>
          <p className="mt-8 max-w-[44ch] text-[15px] text-stone">This pot was tested and certified lead-safe under the RECAST Lead-Safe standard.</p>
        </div>
        {/* the seal stamps down */}
        <motion.div
          className="absolute bottom-6 right-6 md:bottom-10 md:right-10"
          initial={reduced ? { opacity: 0 } : { scale: 2.6, opacity: 0, rotate: -30 }}
          animate={reduced ? { opacity: 1 } : { scale: 1, opacity: 1, rotate: -12 }}
          transition={{ delay: reduced ? 0.2 : 1.7, duration: 0.45, ease: [0.2, 1.4, 0.4, 1] }}
        >
          <div className="relative grid size-32 place-items-center rounded-full md:size-40" style={{ boxShadow: '0 0 0 6px rgba(47,203,137,.15), 0 0 60px rgba(47,203,137,.55)' }}>
            <svg viewBox="0 0 160 160" className="absolute inset-0" aria-hidden>
              <circle cx="80" cy="80" r="76" fill="#2FCB89" />
              <circle cx="80" cy="80" r="64" fill="none" stroke="#0A0A0B" strokeWidth="1.5" strokeDasharray="3 4" />
              <defs><path id="sealpath" d="M80 80 m-54 0 a54 54 0 1 1 108 0 a54 54 0 1 1 -108 0" /></defs>
              <text fontFamily="JetBrains Mono Variable, monospace" fontSize="10.5" fontWeight="700" letterSpacing="3" fill="#0A0A0B"><textPath href="#sealpath">RECAST CERTIFIED · RECAST CERTIFIED ·</textPath></text>
            </svg>
            <div className="relative text-center text-obsidian">
              <p className="display text-[22px] leading-none md:text-[26px]">LEAD-<br />SAFE</p>
            </div>
          </div>
        </motion.div>
      </motion.article>
    </div>
  );
}

export default function Verify() {
  usePageWorld('light');
  const [code, setCode] = useState('');
  const [result, setResult] = useState<{ q: string; c: Cert | null } | null>(null);
  const [err, setErr] = useState('');

  const check = (raw: string) => {
    const q = raw.trim().toUpperCase().replace(/\s+/g, '');
    if (!q) { setErr('Enter the code printed on your pot, for example RC-24-0001.'); return; }
    setErr('');
    setResult({ q, c: CERTS.find(c => c.code === q) ?? null });
  };
  const onSubmit = (e: FormEvent) => { e.preventDefault(); check(code); };

  return (
    <Page title="Verify a Pot · RECAST">
      <div className="world-light">
        <div className="pt-[72px]">
          <p className="bg-molten-deep py-2.5 text-center mono text-xs tracking-[.14em] text-white">DEMO — SAMPLE CERTIFICATES FOR ILLUSTRATION</p>
        </div>
        <section className="pt-20 pb-10 md:pt-28">
          <div className="wrap max-w-4xl text-center">
            <Eyebrow className="tx-molten">Verify a pot</Eyebrow>
            <RevealLines as="h1" lines={['Every safe pot', 'has a code.']} className="display t-hero mt-5" />
            <form onSubmit={onSubmit} className="mx-auto mt-10 max-w-xl" noValidate>
              <label htmlFor="code" className="block text-left text-[15px] font-semibold">Pot code</label>
              <div className={`mt-2 flex rounded-full border-2 bg-white p-1.5 transition-colors focus-within:border-molten ${err ? 'border-[#E5484D]' : 'border-black/10'}`}>
                <input id="code" value={code} onChange={e => setCode(e.target.value)} placeholder="RC-24-0001" autoComplete="off" spellCheck={false}
                  className="mono min-w-0 flex-1 bg-transparent px-5 text-lg uppercase outline-none" aria-invalid={!!err || undefined} aria-describedby={err ? 'code-err' : 'code-hint'} />
                <button className="btn btn-primary"><Search size={18} aria-hidden /> Check</button>
              </div>
              {err ? <p id="code-err" className="mt-2 text-left text-sm text-[#C8282D]">{err}</p> : <p id="code-hint" className="mt-2 text-left text-sm muted">Find it stamped on the base or the handle.</p>}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
                <span className="muted">Try a demo code:</span>
                {CERTS.map(c => <button key={c.code} type="button" onClick={() => { setCode(c.code); check(c.code); }} className="mono rounded-full border border-black/15 px-3 py-1.5 hover:border-molten">{c.code}</button>)}
              </div>
            </form>
          </div>
        </section>
        <section className="pb-32" aria-live="polite">
          <div className="wrap">
            <AnimatePresence mode="wait">
              {result && (result.c ? (
                <motion.div key={result.q} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.3 }}><Certificate c={result.c} /></motion.div>
              ) : (
                <motion.div key={'nf' + result.q} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ ease: EASE }} className="mx-auto max-w-xl rounded-[24px] border border-black/10 bg-white p-10 text-center">
                  <AlertTriangle size={36} strokeWidth={1.5} className="mx-auto tx-lead" aria-hidden />
                  <p className="display t-h2 mt-4">Not found — get it tested</p>
                  <p className="muted mt-3">We have no certificate for <span className="mono font-semibold text-ink">{result.q}</span>. Check the code, or bring the pot for a free test.</p>
                  <div className="mt-6"><Button to="/families#book">Book a free pot test</Button></div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>
      </div>
    </Page>
  );
}
