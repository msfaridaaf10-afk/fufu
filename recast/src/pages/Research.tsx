import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { Eyebrow, FadeIn, RevealLines } from '../components/ui';
import { SOURCES, type Tag } from '../data/sources';
import { NOTES } from '../data/notes';
import { EASE } from '../lib/motion';

const TAGS: Tag[] = ['Health', 'Cookware', 'Ghana', 'Global', 'Funding', 'Solutions'];

export default function Research() {
  usePageWorld('light');
  const [tag, setTag] = useState<Tag | 'All'>('All');
  const list = tag === 'All' ? SOURCES : SOURCES.filter(s => s.tags.includes(tag));
  return (
    <Page title="Research · RECAST">
      <div className="world-light">
        <section className="pt-40 md:pt-52 pb-10">
          <div className="wrap grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <Eyebrow className="tx-molten">Research</Eyebrow>
              <RevealLines as="h1" lines={['Every number,', 'sourced.']} className="display t-hero mt-5" />
            </div>
            <FadeIn className="md:col-span-4" delay={0.3}><p className="lede muted">The {SOURCES.length} sources behind this site. Takeaways are in our own words. Follow each link for the original.</p></FadeIn>
          </div>
        </section>

        <section className="pb-24" aria-labelledby="lib-h">
          <div className="wrap">
            <h2 id="lib-h" className="sr-only">Source library</h2>
            <div role="group" aria-label="Filter sources by topic" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
              {(['All', ...TAGS] as const).map(t => (
                <button key={t} aria-pressed={tag === t} onClick={() => setTag(t)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-[15px] font-medium transition-colors ${tag === t ? 'border-ink bg-ink text-bone' : 'border-black/15 hover:border-ink'}`}>
                  {t}{t !== 'All' && <span className="mono ml-1.5 text-xs opacity-60">{SOURCES.filter(s => s.tags.includes(t)).length}</span>}
                </button>
              ))}
            </div>
            <p className="sr-only" aria-live="polite">{list.length} sources shown</p>
            <motion.ul layout className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {list.map(s => (
                  <motion.li layout key={s.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4, ease: EASE }}
                    className="bento surface-light card-lift flex flex-col p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className="mono text-sm tx-molten">[{s.id}]</span>
                      <span className="mono text-xs muted">{s.year !== '—' ? s.year : 'n.d.'}</span>
                    </div>
                    <p className="mt-4 text-[15px] muted">{s.org}</p>
                    <h3 className="mt-1 text-xl font-semibold leading-snug">{s.title}</h3>
                    <p className="mt-3 text-[16px] flex-1">{s.takeaway}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">{s.tags.map(t => <span key={t} className="rounded-full bg-cream px-2.5 py-1 text-xs">{t}</span>)}</div>
                    {s.url ? (
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1 font-semibold tx-molten link-pour self-start">Read the source <ArrowUpRight size={16} aria-hidden /><span className="sr-only">(opens in new tab)</span></a>
                    ) : <p className="mt-5 text-sm muted">Link to be added by the team.</p>}
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </div>
        </section>

        <section className="world-dark section-sm" aria-labelledby="notes-h">
          <div className="wrap">
            <Eyebrow className="text-aluminium">Field notes</Eyebrow>
            <h2 id="notes-h" className="display t-h1 mt-3">Three short reads.</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {NOTES.map((n, i) => (
                <FadeIn key={n.slug} delay={i * 0.08}>
                  <Link to={`/research/${n.slug}`} className="group bento surface-dark card-lift on-dark flex h-full flex-col p-8">
                    <span className="mono text-xs text-aluminium">FIELD NOTE 0{i + 1} · {n.read}</span>
                    <h3 className="display t-h3 mt-6">{n.title}</h3>
                    <p className="mt-3 text-aluminium flex-1">{n.dek}</p>
                    <span className="mt-8 inline-flex items-center gap-2 text-molten">Read <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden /></span>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Page>
  );
}
