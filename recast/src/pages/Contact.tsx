import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Page } from '../components/Layout';
import { usePageWorld } from '../components/World';
import { Eyebrow, RevealLines } from '../components/ui';
import { SmartForm, type Field } from '../components/Form';

const FORMS: { id: string; label: string; title: string; fields: Field[]; submit: string; ok: string }[] = [
  { id: 'general', label: 'General', title: 'Say hello', submit: 'Send message', ok: 'We’ll reply within a few days.', fields: [
    { name: 'name', label: 'Name', required: true, autoComplete: 'name', half: true },
    { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', half: true },
    { name: 'msg', label: 'Message', type: 'textarea', required: true },
  ] },
  { id: 'partner', label: 'Partners & funders', title: 'Partner enquiry', submit: 'Send enquiry', ok: 'Thank you. We’ll send our pilot plan and assumptions.', fields: [
    { name: 'name', label: 'Name', required: true, autoComplete: 'name', half: true },
    { name: 'org', label: 'Organisation', required: true, autoComplete: 'organization', half: true },
    { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', half: true },
    { name: 'type', label: 'Interest', type: 'select', required: true, options: ['Results-based funding', 'Grant funding', 'Smelter partnership', 'Health / research partnership', 'Other'], half: true },
    { name: 'msg', label: 'Message', type: 'textarea' },
  ] },
  { id: 'country', label: 'Bring RECAST to your country', title: 'Bring RECAST to your country', submit: 'Send', ok: 'Thank you. We’ll be in touch as we plan each phase.', fields: [
    { name: 'name', label: 'Name', required: true, autoComplete: 'name', half: true },
    { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', half: true },
    { name: 'country', label: 'Country', required: true, autoComplete: 'country-name', half: true },
    { name: 'role', label: 'You are…', type: 'select', required: true, options: ['A possible local operator', 'An NGO', 'A government agency', 'A pot maker', 'A funder', 'Other'], half: true },
    { name: 'why', label: 'What do you know about lead in cookware where you are?', type: 'textarea' },
  ] },
  { id: 'news', label: 'Newsletter', title: 'Pilot updates', submit: 'Subscribe', ok: 'You’re on the list. (Demo: nothing sent.)', fields: [
    { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  ] },
];

export default function Contact() {
  usePageWorld('light');
  const [tab, setTab] = useState('general');
  const f = FORMS.find(x => x.id === tab)!;
  return (
    <Page title="Contact · RECAST">
      <div className="world-light">
        <section className="pt-40 md:pt-52 pb-24">
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow className="tx-molten">Contact</Eyebrow>
              <RevealLines as="h1" lines={['Let’s take', 'lead out', 'together.']} className="display t-hero mt-5" />
              <p className="lede muted mt-8">Families and schools in Kumasi: book a free test on the <Link className="text-link" to="/families#book">Families</Link> or <Link className="text-link" to="/schools#audit">Schools</Link> page.</p>
            </div>
            <div className="lg:col-span-7">
              <div role="tablist" aria-label="Enquiry type" className="no-scrollbar mb-6 flex gap-2 overflow-x-auto"
                onKeyDown={e => {
                  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
                  const i = FORMS.findIndex(x => x.id === tab), n = (i + (e.key === 'ArrowRight' ? 1 : -1) + FORMS.length) % FORMS.length;
                  setTab(FORMS[n].id); document.getElementById(`tab-${FORMS[n].id}`)?.focus();
                }}>
                {FORMS.map(x => (
                  <button key={x.id} role="tab" id={`tab-${x.id}`} aria-selected={tab === x.id} tabIndex={tab === x.id ? 0 : -1} aria-controls={`panel-${x.id}`} onClick={() => setTab(x.id)}
                    className={`shrink-0 rounded-full border px-4 py-2.5 text-[15px] font-medium transition-colors ${tab === x.id ? 'border-ink bg-ink text-bone' : 'border-black/15 hover:border-ink'}`}>{x.label}</button>
                ))}
              </div>
              <div role="tabpanel" id={`panel-${f.id}`} aria-labelledby={`tab-${f.id}`}>
                <h2 className="display t-h2 mb-6">{f.title}</h2>
                <SmartForm key={f.id} fields={f.fields} submitLabel={f.submit} successTitle="Thank you" successText={f.ok} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </Page>
  );
}
