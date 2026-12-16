import { useId, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button } from './ui';
import { EASE } from '../lib/motion';

export type Field = {
  name: string;
  label: string;
  type?: 'text' | 'tel' | 'email' | 'select' | 'textarea' | 'number' | 'date';
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  hint?: string;
  placeholder?: string;
  half?: boolean;
};

const validate = (f: Field, v: string) => {
  if (f.required && !v.trim()) return `Please enter ${f.label.toLowerCase()}.`;
  if (!v) return '';
  if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'That email doesn’t look right. Check for a missing @ or dot.';
  if (f.type === 'tel' && v.replace(/[^\d]/g, '').length < 9) return 'Please enter a phone number with at least 9 digits.';
  return '';
};

/** Front-end-only form with inline validation and a success animation. */
export function SmartForm({ fields, submitLabel, successTitle, successText, dark = false, id }: { fields: Field[]; submitLabel: string; successTitle: string; successText: string; dark?: boolean; id?: string }) {
  const uid = useId();
  const [values, setValues] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [sent, setSent] = useState(false);
  const [summary, setSummary] = useState<string[]>([]);
  const optionalCount = fields.filter(f => !f.required).length;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = fields.map(f => ({ f, e: validate(f, values[f.name] ?? '') })).filter(x => x.e);
    setTouched(Object.fromEntries(fields.map(f => [f.name, true])));
    if (errs.length) {
      setSummary(errs.map(x => x.f.label));
      document.getElementById(`${uid}-${errs[0].f.name}`)?.focus();
      return;
    }
    setSent(true);
  };

  return (
    <div id={id} className={`relative bento p-6 sm:p-10 ${dark ? 'world-dark surface-dark' : 'world-light surface-light'}`}>
      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.form key="f" noValidate onSubmit={onSubmit} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
            {summary.length > 0 && (
              <div role="alert" className="mb-6 rounded-xl border border-[#E5484D]/50 bg-[#E5484D]/10 p-4 text-[15px]">
                Please check {summary.length === 1 ? 'this field' : 'these fields'}: {summary.join(', ')}.
              </div>
            )}
            <p className="caption muted mb-5">{optionalCount && optionalCount < fields.length / 2 ? 'Fields marked (optional) can be left blank.' : 'Fields marked * are required.'}</p>
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map(f => {
                const v = values[f.name] ?? '';
                const err = touched[f.name] ? validate(f, v) : '';
                const valid = touched[f.name] && !err && v.trim() !== '';
                const fid = `${uid}-${f.name}`;
                const showStar = !(optionalCount && optionalCount < fields.length / 2) && f.required;
                const showOpt = optionalCount && optionalCount < fields.length / 2 && !f.required;
                const common = {
                  id: fid, name: f.name, value: v, autoComplete: f.autoComplete, placeholder: f.placeholder,
                  'aria-invalid': !!err || undefined, 'aria-describedby': err ? `${fid}-e` : f.hint ? `${fid}-h` : undefined,
                  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setValues(s => ({ ...s, [f.name]: e.target.value })); },
                  onBlur: () => setTouched(t => ({ ...t, [f.name]: true })),
                };
                return (
                  <div key={f.name} className={`field ${err ? 'invalid' : valid ? 'valid' : ''} ${f.half ? '' : 'sm:col-span-2'}`}>
                    <label htmlFor={fid}>{f.label}{showStar ? <span aria-hidden className="tx-molten"> *</span> : null}{showOpt ? <span className="muted font-normal"> (optional)</span> : null}</label>
                    {f.type === 'select' ? (
                      <select {...common}><option value="">Choose…</option>{f.options!.map(o => <option key={o}>{o}</option>)}</select>
                    ) : f.type === 'textarea' ? (
                      <textarea rows={4} {...common} />
                    ) : (
                      <input type={f.type ?? 'text'} inputMode={f.type === 'tel' ? 'tel' : undefined} {...common} />
                    )}
                    {err ? <p id={`${fid}-e`} className="err">{err}</p> : f.hint ? <p id={`${fid}-h`} className="hint muted">{f.hint}</p> : null}
                  </div>
                );
              })}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button type="submit">{submitLabel}</Button>
              <p className="caption muted">Demo form: nothing is sent yet.</p>
            </div>
          </motion.form>
        ) : (
          <motion.div key="s" role="status" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: EASE }} className="py-10 text-center">
            <motion.div className="mx-auto grid size-24 place-items-center rounded-full bg-certified text-obsidian" initial={{ scale: 0 }} animate={{ scale: [0, 1.15, 1] }} transition={{ duration: 0.7, ease: EASE }} style={{ boxShadow: '0 0 0 12px rgba(47,203,137,.15), 0 0 60px rgba(47,203,137,.5)' }}>
              <Check size={44} strokeWidth={2.5} aria-hidden />
            </motion.div>
            <h3 className="display t-h2 mt-8">{successTitle}</h3>
            <p className="lede muted mt-3 mx-auto measure">{successText}</p>
            <button className="mt-6 text-link" onClick={() => { setSent(false); setValues({}); setTouched({}); setSummary([]); }}>Send another</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
