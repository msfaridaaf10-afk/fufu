import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type ElementType, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import { SOURCES, sourceById } from '../data/sources';
import { EASE, prefersReducedMotion } from '../lib/motion';

/* ───────────────────────── Sources drawer ───────────────────────── */

const SourcesCtx = createContext<{ open: (id?: number) => void }>({ open: () => {} });
export const useSources = () => useContext(SourcesCtx);

export function SourcesProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [focusId, setFocusId] = useState<number | undefined>();
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const onPitch = useLocation().pathname.startsWith('/pitch');

  const openDrawer = useCallback((id?: number) => {
    opener.current = document.activeElement as HTMLElement;
    setFocusId(id); setOpen(true);
  }, []);
  const close = () => { setOpen(false); opener.current?.focus?.(); };

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => {
      const el = focusId ? document.getElementById(`src-${focusId}`) : panel.current?.querySelector<HTMLElement>('button');
      el?.scrollIntoView({ block: 'center' }); (el as HTMLElement | null)?.focus?.();
    }, 350);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = ''; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, focusId]);

  return (
    <SourcesCtx.Provider value={{ open: openDrawer }}>
      {children}
      {!onPitch && <button
        onClick={() => openDrawer()}
        className="fixed bottom-4 right-4 z-[70] btn btn-sm !min-h-[44px] !px-4 border border-white/15 bg-obsidian/85 text-bone backdrop-blur-xl shadow-lg"
        aria-label={`Open sources (${SOURCES.length})`}
        data-cursor="hover"
      >
        <BookOpen size={16} strokeWidth={1.5} aria-hidden /> <span className="hidden sm:inline">Sources</span> <span className="mono text-aluminium text-xs">{SOURCES.length}</span>
      </button>}
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-[140] bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
            <motion.aside
              ref={panel}
              role="dialog" aria-modal="true" aria-labelledby="sources-title"
              data-lenis-prevent
              className="fixed right-0 top-0 z-[150] h-full w-full max-w-[560px] overflow-y-auto bg-graphite text-bone border-l border-steel"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.6, ease: EASE }}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-steel bg-graphite/95 px-6 py-5 backdrop-blur">
                <div>
                  <p className="eyebrow text-molten">Every number, sourced</p>
                  <h2 id="sources-title" className="display text-3xl mt-1">Sources</h2>
                </div>
                <button onClick={close} className="grid size-11 place-items-center rounded-full border border-steel hover:border-molten" aria-label="Close sources"><X size={20} strokeWidth={1.5} /></button>
              </div>
              <ol className="px-6 py-4">
                {SOURCES.map(s => (
                  <li key={s.id} id={`src-${s.id}`} tabIndex={-1} className={`rounded-2xl p-4 -mx-2 mb-1 outline-none ${focusId === s.id ? 'bg-molten/10 ring-1 ring-molten/50' : ''}`}>
                    <div className="flex gap-4">
                      <span className="mono text-molten text-sm pt-0.5">[{s.id}]</span>
                      <div>
                        <p className="text-sm text-aluminium">{s.org} · {s.year !== '—' ? s.year : 'n.d.'}</p>
                        <p className="font-semibold leading-snug mt-0.5">{s.title}</p>
                        <p className="text-[15px] text-bone/85 mt-1">{s.takeaway}</p>
                        <SourceLinks s={s} />
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="px-6 pb-10 caption text-aluminium">Takeaways are summaries in our own words. Follow each link for the original.</p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </SourcesCtx.Provider>
  );
}

function SourceLinks({ s }: { s: ReturnType<typeof sourceById> }) {
  if (!s.url) return <p className="caption text-aluminium mt-2">Link to be added by the team.</p>;
  return (
    <p className="mt-2 flex flex-wrap gap-x-4 text-sm">
      <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-molten link-pour">Open source <ArrowUpRight size={14} aria-hidden /><span className="sr-only">(opens in new tab)</span></a>
      {s.extraUrl && <a href={s.extraUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-molten link-pour">Second source <ArrowUpRight size={14} aria-hidden /><span className="sr-only">(opens in new tab)</span></a>}
    </p>
  );
}

/* ───────────────────────── Citation marker ───────────────────────── */

export function Cite({ id }: { id: number | number[] }) {
  const ids = Array.isArray(id) ? id : [id];
  return <>{ids.map(i => <CiteOne key={i} id={i} />)}</>;
}

function CiteOne({ id }: { id: number }) {
  const s = sourceById(id);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0, above: false });
  const btn = useRef<HTMLButtonElement>(null);
  const tipId = useId();
  const { open: openDrawer } = useSources();
  const hideT = useRef<number>();

  const show = () => {
    window.clearTimeout(hideT.current);
    const r = btn.current!.getBoundingClientRect();
    const w = Math.min(340, window.innerWidth - 24);
    const x = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), window.innerWidth - w - 12);
    const above = r.bottom + 220 > window.innerHeight;
    setPos({ x, y: above ? r.top - 8 : r.bottom + 8, above });
    setOpen(true);
  };
  const hide = () => { hideT.current = window.setTimeout(() => setOpen(false), 160); };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onScroll = () => setOpen(false);
    window.addEventListener('keydown', onKey); window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('scroll', onScroll); };
  }, [open]);

  return (
    <span className="relative inline-block align-super leading-none">
      <button
        ref={btn}
        type="button"
        className="mono ml-0.5 rounded px-[3px] text-[0.55em] font-semibold tx-molten hover:bg-molten/15 focus-visible:bg-molten/15"
        style={{ verticalAlign: 'super', fontSize: 'max(11px, .5em)' }}
        aria-describedby={open ? tipId : undefined}
        aria-label={`Source ${id}: ${s.org}`}
        onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}
        onClick={() => (open ? openDrawer(id) : show())}
        data-cursor="hover"
      >[{id}]</button>
      <AnimatePresence>
        {open && (
          <motion.span
            id={tipId} role="tooltip"
            onMouseEnter={() => window.clearTimeout(hideT.current)} onMouseLeave={hide}
            initial={{ opacity: 0, y: pos.above ? 6 : -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed z-[160] block w-[min(340px,calc(100vw-24px))] rounded-2xl border border-steel bg-graphite p-4 text-left text-bone shadow-2xl"
            style={{ left: pos.x, top: pos.y, transform: pos.above ? 'translateY(-100%)' : undefined, fontSize: 15, lineHeight: 1.45, letterSpacing: 0, textTransform: 'none', fontFamily: 'var(--font-sans)', fontStyle: 'normal', fontWeight: 400 }}
          >
            <span className="block mono text-xs text-molten">[{id}] {s.org}{s.year !== '—' ? ` · ${s.year}` : ''}</span>
            <span className="block mt-1.5">{s.takeaway}</span>
            <span className="mt-3 flex gap-4 text-sm">
              {s.url
                ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-molten link-pour">Original source <ArrowUpRight size={13} aria-hidden /></a>
                : <span className="text-aluminium">Link to be added</span>}
              <button type="button" className="text-aluminium hover:text-bone" onClick={() => openDrawer(id)}>All sources</button>
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

/* ───────────────────────── Text reveal ───────────────────────── */

export function RevealLines({ lines, as: Tag = 'h2', className = '', delay = 0, once = true }: { lines: ReactNode[]; as?: ElementType; className?: string; delay?: number; once?: boolean }) {
  const reduced = prefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once, margin: '0px 0px -8% 0px' });
  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span className="line-mask" key={i}>
          <motion.span
            initial={reduced ? { opacity: 0 } : { y: '110%' }}
            animate={inView ? (reduced ? { opacity: 1 } : { y: '0%' }) : undefined}
            transition={{ duration: reduced ? 0.2 : 1.1, ease: EASE, delay: delay + i * 0.09 }}
          >{l}</motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function FadeIn({ children, className = '', delay = 0, y = 24, as = 'div' }: { children: ReactNode; className?: string; delay?: number; y?: number; as?: 'div' | 'li' | 'section' | 'p' | 'article' }) {
  const reduced = prefersReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: reduced ? 0.2 : 0.9, ease: EASE, delay }}
    >{children}</M>
  );
}

/* ───────────────────────── Count-up number ───────────────────────── */

export function CountUp({ to, decimals = 0, prefix = '', suffix = '', duration = 1.8, className = '', mono = true }: { to: number; decimals?: number; prefix?: string; suffix?: string; duration?: number; className?: string; mono?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  const done = useRef(false);
  useEffect(() => {
    const el = ref.current!;
    if (prefersReducedMotion()) { setV(to); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || done.current) return;
      done.current = true;
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / (duration * 1000));
        setV(to * (1 - Math.pow(1 - k, 4)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);
  const text = v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const final = to.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span ref={ref} className={`${mono ? 'mono' : ''} tabular-nums ${className}`}>
      <span aria-hidden>{prefix}{text}{suffix}</span>
      <span className="sr-only">{prefix}{final}{suffix}</span>
    </span>
  );
}

/** Smoothly morphs to a changing number (impact calculator). */
export function MorphNumber({ value, decimals = 0, prefix = '', suffix = '', className = '' }: { value: number; decimals?: number; prefix?: string; suffix?: string; className?: string }) {
  const [shown, setShown] = useState(value);
  const cur = useRef(value);
  useEffect(() => {
    if (prefersReducedMotion()) { cur.current = value; setShown(value); return; }
    let raf = 0; const from = cur.current; const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 600); const e = 1 - Math.pow(1 - k, 3);
      cur.current = from + (value - from) * e; setShown(cur.current);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span className={`mono tabular-nums ${className}`}>{prefix}{shown.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
}

/* ───────────────────────── Magnetic buttons ───────────────────────── */

type BtnProps = { children: ReactNode; variant?: 'primary' | 'ghost'; size?: 'sm' | 'md'; className?: string; to?: string; href?: string; onClick?: () => void; type?: 'button' | 'submit'; magnetic?: boolean; ariaLabel?: string };

export function Button({ children, variant = 'primary', size = 'md', className = '', to, href, onClick, type = 'button', magnetic = true, ariaLabel }: BtnProps) {
  const ref = useRef<HTMLElement>(null);
  const onMove = (e: React.PointerEvent) => {
    if (!magnetic || e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const r = ref.current!.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    ref.current!.style.transform = `translate(${dx * 0.22}px, ${dy * 0.3}px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ''; };
  const cls = `btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} ${size === 'sm' ? 'btn-sm' : ''} ${className}`;
  const common = { className: cls, onPointerMove: onMove, onPointerLeave: onLeave, 'data-cursor': 'hover', 'aria-label': ariaLabel };
  if (to) return <Link ref={ref as React.Ref<HTMLAnchorElement>} to={to} {...common}>{children}</Link>;
  if (href) return <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} {...common}>{children}</a>;
  return <button ref={ref as React.Ref<HTMLButtonElement>} type={type} onClick={onClick} {...common}>{children}</button>;
}

/* ───────────────────────── Labels ───────────────────────── */

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

/** Honesty badges: illustrative / demo / target / estimate / planned. */
export function Label({ children, tone = 'neutral', className = '' }: { children: ReactNode; tone?: 'neutral' | 'warn' | 'safe' | 'lead'; className?: string }) {
  const tones = {
    neutral: 'border-current/30 text-current opacity-80',
    warn: 'border-molten/60 tx-molten',
    safe: 'border-certified/60 tx-safe',
    lead: 'border-lead/60 tx-lead',
  } as const;
  return <span className={`mono inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] uppercase tracking-[0.14em] ${tones[tone]} ${className}`}>{children}</span>;
}

export function useIsomorphicLayoutEffect(f: () => void | (() => void), d: unknown[]) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return (typeof window !== 'undefined' ? useLayoutEffect : useEffect)(f, d);
}
