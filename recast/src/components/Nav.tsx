import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Volume2, VolumeX, X, Presentation } from 'lucide-react';
import { Logo } from './Logo';
import { Button } from './ui';
import { useWorld } from './World';
import { EASE } from '../lib/motion';
import { ambient } from '../lib/sound';
import { FamilyArt, FunderArt, MakerArt, SchoolArt } from './Illustrations';

const LINKS = [
  { to: '/the-problem', label: 'The Problem' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '#serve', label: 'Who We Serve' },
  { to: '/impact', label: 'Impact' },
  { to: '/global', label: 'Global' },
  { to: '/research', label: 'Research' },
];

export const SERVE = [
  { to: '/families', label: 'Families', text: 'Free pot test. Trade your old pot in.', Art: FamilyArt },
  { to: '/schools', label: 'Schools', text: 'Kitchen audit and bulk safe pots.', Art: SchoolArt },
  { to: '/pot-makers', label: 'Pot Makers', text: 'Clean metal. Your craft stays.', Art: MakerArt },
  { to: '/partners', label: 'Funders & Partners', text: 'Pay per kg of lead removed.', Art: FunderArt },
];

export function Nav() {
  const { world } = useWorld();
  const dark = world === 'dark';
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [sound, setSound] = useState(false);
  const [hidden, setHidden] = useState(false);
  const loc = useLocation();
  const megaRef = useRef<HTMLDivElement>(null);
  const megaBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => { setMega(false); setMobile(false); }, [loc.pathname]);
  useEffect(() => {
    let last = scrollY;
    const on = () => { const y = scrollY; setHidden(prev => (y > 300 && y > last + 4 ? true : y < last - 4 ? false : prev)); last = y; };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMega(false); megaBtn.current?.focus(); } };
    const onClick = (e: MouseEvent) => { if (!megaRef.current?.contains(e.target as Node) && !megaBtn.current?.contains(e.target as Node)) setMega(false); };
    window.addEventListener('keydown', onKey); window.addEventListener('mousedown', onClick);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('mousedown', onClick); };
  }, [mega]);
  useEffect(() => {
    document.documentElement.style.overflow = mobile ? 'hidden' : '';
    if (!mobile) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobile(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobile]);

  const toggleSound = () => { if (sound) ambient.disable(); else ambient.enable(); setSound(!sound); };
  const serveActive = SERVE.some(s => loc.pathname.startsWith(s.to));

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-transform duration-500 ${hidden && !mega && !mobile ? '-translate-y-full' : ''}`}
        style={{ transitionTimingFunction: 'var(--ease)' }}
      >
        <div
          className={`border-b transition-colors duration-500 ${dark ? 'border-white/[.07] text-bone' : 'border-black/[.06] text-ink'}`}
          style={{ background: dark ? 'rgba(10,10,11,.7)' : 'rgba(245,240,232,.7)', backdropFilter: 'blur(20px) saturate(1.4)', WebkitBackdropFilter: 'blur(20px) saturate(1.4)' }}
        >
          <nav className="wrap flex h-[72px] items-center justify-between gap-4" aria-label="Main">
            <Link to="/" className="shrink-0 rounded-md" aria-label="RECAST home"><Logo size={26} /></Link>

            <ul className="hidden lg:flex items-center gap-1 xl:gap-2 text-[15px]">
              {LINKS.map(l => l.to === '#serve' ? (
                <li key={l.to} className="relative">
                  <button
                    ref={megaBtn}
                    className={`flex items-center gap-1 rounded-full px-3 py-2 hover:bg-current/[.06] ${serveActive ? 'font-semibold' : ''}`}
                    aria-expanded={mega} aria-controls="mega-menu" onClick={() => setMega(!mega)}
                    onMouseEnter={() => setMega(true)}
                  >
                    {l.label} <ChevronDown size={16} strokeWidth={1.5} className={`transition-transform ${mega ? 'rotate-180' : ''}`} aria-hidden />
                  </button>
                </li>
              ) : (
                <li key={l.to}>
                  <NavLink to={l.to} className={({ isActive }) => `block rounded-full px-3 py-2 hover:bg-current/[.06] ${isActive ? 'font-semibold' : ''}`}>
                    {({ isActive }) => <span className={`link-pour ${isActive ? '!bg-[length:100%_2px]' : ''}`}>{l.label}</span>}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <button onClick={toggleSound} className="grid size-11 place-items-center rounded-full hover:bg-current/[.08]" aria-pressed={sound} aria-label={sound ? 'Turn ambient sound off' : 'Turn ambient sound on'} title="Ambient sound">
                {sound ? <Volume2 size={18} strokeWidth={1.5} /> : <VolumeX size={18} strokeWidth={1.5} />}
              </button>
              <Link to="/pitch" className="inline-flex h-11 items-center gap-2 rounded-full border border-current/25 px-4 text-[15px] font-medium hover:border-molten hover:text-molten" aria-label="Watch the 3-minute pitch"><Presentation size={17} strokeWidth={1.75} aria-hidden /><span>Pitch</span></Link>
              <Button to="/families#book" size="sm" className="hidden sm:inline-flex">Book a free pot test</Button>
              <button className="lg:hidden grid size-11 place-items-center rounded-full hover:bg-current/[.08]" onClick={() => setMobile(true)} aria-label="Open menu" aria-expanded={mobile} aria-controls="mobile-menu">
                <Menu size={22} strokeWidth={1.5} />
              </button>
            </div>
          </nav>
        </div>

        <AnimatePresence>
          {mega && (
            <motion.div
              id="mega-menu" ref={megaRef}
              onMouseLeave={() => setMega(false)}
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE }}
              className="absolute inset-x-0 top-[72px] hidden lg:block"
            >
              <div className="wrap pt-3">
                <ul className={`grid grid-cols-4 gap-4 rounded-[28px] p-4 shadow-2xl ${dark ? 'bg-graphite border border-steel text-bone' : 'bg-white text-ink'}`}>
                  {SERVE.map(({ to, label, text, Art }, i) => (
                    <motion.li key={to} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.5, ease: EASE }}>
                      <Link to={to} className={`group block rounded-[20px] p-5 card-lift ${dark ? 'on-dark bg-obsidian/60 hover:bg-obsidian' : 'bg-cream hover:bg-cream/70'}`}>
                        <Art dark={dark} className="h-24 w-auto transition-transform duration-500 group-hover:scale-105" />
                        <p className="display text-2xl mt-4">{label}</p>
                        <p className={`text-[15px] mt-1 ${dark ? 'text-aluminium' : 'text-stone'}`}>{text}</p>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobile && (
          <motion.div
            id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu"
            className="fixed inset-0 z-[120] flex flex-col overflow-y-auto bg-obsidian text-bone"
            data-lenis-prevent
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="wrap flex h-[72px] items-center justify-between">
              <Link to="/" aria-label="RECAST home"><Logo size={26} /></Link>
              <button className="grid size-11 place-items-center rounded-full border border-steel" onClick={() => setMobile(false)} aria-label="Close menu" autoFocus><X size={22} strokeWidth={1.5} /></button>
            </div>
            <ul className="wrap mt-6 flex flex-col gap-1">
              {[{ to: '/', label: 'Home' }, ...LINKS.filter(l => l.to !== '#serve'), ...SERVE.map(s => ({ to: s.to, label: s.label })), { to: '/verify', label: 'Verify a pot' }, { to: '/about', label: 'About' }, { to: '/contact', label: 'Contact' }, { to: '/pitch', label: 'The 3-minute pitch' }].map((l, i) => (
                <li key={l.to} className="line-mask">
                  <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.15 + i * 0.035, duration: 0.7, ease: EASE }}>
                    <NavLink to={l.to} end className={({ isActive }) => `display block py-1.5 text-[clamp(2rem,9vw,3.2rem)] ${isActive ? 'text-molten' : ''}`}>{l.label}</NavLink>
                  </motion.span>
                </li>
              ))}
            </ul>
            <div className="wrap mt-8 pb-28">
              <Button to="/families#book" className="w-full">Book a free pot test</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
