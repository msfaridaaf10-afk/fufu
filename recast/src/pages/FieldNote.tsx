import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { Cite, Eyebrow, FadeIn, RevealLines } from '../components/ui';
import { NOTES } from '../data/notes';
import NotFound from './NotFound';

export default function FieldNote() {
  usePageWorld('light');
  const { slug } = useParams();
  const i = NOTES.findIndex(n => n.slug === slug);
  if (i < 0) return <NotFound />;
  const n = NOTES[i];
  const next = NOTES[(i + 1) % NOTES.length];
  return (
    <Page title={`${n.title} · RECAST Field Notes`}>
      <article className="world-light">
        <header className="pt-40 md:pt-52">
          <div className="wrap max-w-4xl">
            <Link to="/research" className="inline-flex items-center gap-2 text-[15px] muted hover:text-ink"><ArrowLeft size={16} aria-hidden /> Research</Link>
            <Eyebrow className="tx-molten mt-10">Field note 0{i + 1} · {n.read} read</Eyebrow>
            <RevealLines as="h1" lines={[n.title]} className="display t-h1 mt-4" />
            <p className="pull t-h3 mt-6 muted">{n.dek}</p>
          </div>
        </header>
        <div className="wrap max-w-4xl py-16">
          <div className="measure text-[19px] leading-[1.7] space-y-6">
            {n.paras.map((p, k) => <FadeIn as="p" key={k} className={k === 0 ? 'first-letter:font-[family-name:var(--font-display)] first-letter:float-left first-letter:mr-3 first-letter:text-[4.6rem] first-letter:leading-[.8] first-letter:text-molten-deep' : ''}>{p.text}{p.cite ? <Cite id={p.cite} /> : null}</FadeIn>)}
          </div>
          <p className="caption muted mt-12">Written by the RECAST team in our own words. Sources are linked at each marker.</p>
          <Link to={`/research/${next.slug}`} className="group mt-16 block rounded-[24px] bg-white p-8 card-lift">
            <span className="mono text-xs muted">NEXT FIELD NOTE</span>
            <span className="display t-h2 mt-2 block group-hover:text-molten-deep">{next.title} →</span>
          </Link>
        </div>
      </article>
    </Page>
  );
}
