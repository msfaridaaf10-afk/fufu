import { Briefcase, Recycle, Scale, Globe2 } from 'lucide-react';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { VISION } from '../components/Footer';
import { Button, Eyebrow, FadeIn, Label, RevealLines } from '../components/ui';
import { Logo } from '../components/Logo';

export const ONE_SENTENCE = 'We help families and school kitchens in low- and middle-income countries, starting in Ghana, solve hidden lead poisoning from scrap-metal cooking pots by offering a pot-for-pot exchange and clean metal for local pot makers, creating healthier children, safer jobs and a closed metal loop.';

const TEAM = [
  { name: 'Farida Ibrahim', role: 'CEO & Founder' },
  { name: 'Adham Youssef', role: 'Head of Finance & Accounting' },
  { name: 'Akram Attia', role: 'Operations' },
  { name: 'Dirar Al Tamimi', role: 'Sales & IT' },
  { name: 'Mohammad Ebead', role: 'HR' },
  { name: 'Lara', role: 'Marketing' },
];
const initials = (n: string) => n.split(' ').filter(w => /^[A-Z]/.test(w)).map(w => w[0]).slice(0, 2).join('');

export default function About() {
  usePageWorld('light');
  return (
    <Page title="About · RECAST">
      <div className="world-light">
        <section className="pt-40 md:pt-52">
          <div className="wrap">
            <Eyebrow className="tx-molten">About RECAST</Eyebrow>
            <RevealLines as="h1" lines={['Making the', 'invisible visible.']} className="display t-hero mt-5" />
          </div>
        </section>

        <section className="section-sm" aria-labelledby="mission-h">
          <div className="wrap grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4"><Eyebrow className="muted">Our mission</Eyebrow><h2 id="mission-h" className="sr-only">Mission</h2></div>
            <div className="md:col-span-8">
              <FadeIn><p className="text-[clamp(1.4rem,2.6vw,2.1rem)] leading-[1.35] font-medium">{ONE_SENTENCE}</p></FadeIn>
              <FadeIn delay={0.15}><p className="pull t-h2 mt-12 tx-molten">{VISION}</p></FadeIn>
            </div>
          </div>
        </section>

        <section className="world-dark section-sm" aria-labelledby="origin-h">
          <div className="wrap grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <Eyebrow className="text-aluminium">How it started</Eyebrow>
              <h2 id="origin-h" className="display t-h1 mt-3">A pot that looked fine.</h2>
            </div>
            <div className="md:col-span-7 space-y-5 text-[18px] measure">
              <p>We are a team of business students. We started by asking a simple question: what is the most ordinary thing that could be doing the most harm?</p>
              <p className="text-aluminium">The answer surprised us. Not a factory or a river. A cooking pot. Research showed that pots cast from scrap can leach lead into every meal, and that nobody can tell by looking.</p>
              <p className="text-aluminium">Warnings alone don’t change what families can afford. So we designed a business: test for free, trade the poisoned pot in, sell clean metal back to the makers. A loop that pays for itself.</p>
              <Label className="mt-2">Team story · to be completed by the team</Label>
            </div>
          </div>
        </section>

        <section className="section-sm" aria-labelledby="team-h">
          <div className="wrap">
            <h2 id="team-h" className="display t-h1">The team</h2>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TEAM.map((m, i) => (
                <FadeIn as="li" key={m.name} delay={i * 0.06} className="bento surface-light card-lift overflow-hidden">
                  <div className="brushed relative grid aspect-[16/10] place-items-center text-bone" aria-hidden>
                    <span className="display text-[clamp(3.5rem,7vw,5.5rem)] leading-none">{initials(m.name)}</span>
                    <span className="absolute left-5 top-5 text-bone/60"><Logo size={16} /></span>
                  </div>
                  <div className="p-6"><p className="text-xl font-semibold">{m.name}</p><p className="muted">{m.role}</p></div>
                </FadeIn>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-sm pt-0" aria-labelledby="prin-h">
          <div className="wrap">
            <h2 id="prin-h" className="display t-h1">Principles</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-4">
              {[
                { I: Scale, t: 'Honest numbers', d: 'Every statistic is sourced. Every target is labelled as a target.' },
                { I: Briefcase, t: 'Keep local jobs', d: 'Pot makers are partners, not the problem. Their craft stays.' },
                { I: Recycle, t: 'Lead never returns to food', d: 'Poisoned metal goes only to formal smelters, with a tracked chain of custody.' },
                { I: Globe2, t: 'Built to scale, run locally', d: 'One global standard. Local operators, local people.' },
              ].map(({ I, t, d }, i) => (
                <FadeIn key={t} delay={i * 0.06} className="bento surface-light p-7">
                  <I size={28} strokeWidth={1.5} className="tx-molten" aria-hidden />
                  <h3 className="display t-h3 mt-5">{t}</h3>
                  <p className="muted mt-2 text-[16px]">{d}</p>
                </FadeIn>
              ))}
            </div>
            <div className="mt-12"><Button to="/contact">Get in touch</Button></div>
          </div>
        </section>
      </div>
    </Page>
  );
}
