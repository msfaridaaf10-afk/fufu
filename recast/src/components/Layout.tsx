import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EASE, ScrollTrigger, getLenis, prefersReducedMotion, scrollToTop } from '../lib/motion';
import { useWorld, useWorldSensor } from './World';
import { Footer } from './Footer';

let firstPage = true;

/** Wraps each route. On leave, molten metal pours across the screen;
 *  on enter it cools to the new page's colour and wipes away. */
export function Page({ children, footer = true, title }: { children: ReactNode; footer?: boolean; title: string }) {
  const { world } = useWorld();
  const loc = useLocation();
  const skipEnter = useRef(firstPage);
  const reduced = prefersReducedMotion();
  useWorldSensor();

  useEffect(() => {
    firstPage = false;
    document.title = title;
    scrollToTop();
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
      if (loc.hash) {
        const el = document.getElementById(loc.hash.slice(1));
        if (el) { const l = getLenis(); if (l) l.scrollTo(el, { offset: -90 }); else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); }
      }
    }, 120);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cool = world === 'dark' ? '#0A0A0B' : '#F5F0E8';
  return (
    <motion.div className="relative" exit={{ opacity: reduced ? 0 : 1 }} transition={{ duration: reduced ? 0.15 : 0.55 }}>
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      {footer && <Footer />}
      {!reduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[180]"
          initial={skipEnter.current ? { clipPath: 'inset(0 0 0 100%)' } : { clipPath: 'inset(0 0% 0 0%)' }}
          animate={{ clipPath: 'inset(0 0% 0 100%)' }}
          exit={{ clipPath: ['inset(0 100% 0 0%)', 'inset(0 0% 0 0%)'], transition: { duration: 0.5, ease: EASE } }}
          transition={{ duration: 0.55, ease: EASE, delay: skipEnter.current ? 0 : 0.28 }}
        >
          <div className="absolute inset-0" style={{ background: 'linear-gradient(100deg,#FF6A1A,#FFB347 60%,#FF6A1A)' }} />
          <motion.div
            className="absolute inset-0"
            style={{ background: cool }}
            initial={{ opacity: skipEnter.current ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0 } }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          />
          {/* molten leading edge */}
          <div className="absolute inset-y-0 left-0 w-24 -translate-x-full" style={{ background: 'linear-gradient(90deg,transparent,rgba(255,179,71,.9))', filter: 'blur(14px)' }} />
        </motion.div>
      )}
    </motion.div>
  );
}
