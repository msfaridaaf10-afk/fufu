import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE, prefersReducedMotion } from '../lib/motion';

/** First visit only: R-E-C-A-S-T is poured into a mould and cools. Under 2 seconds. */
export function Loader() {
  const [show, setShow] = useState(() => {
    try { return !sessionStorage.getItem('recast-poured'); } catch { return false; }
  });
  useEffect(() => {
    if (!show) return;
    try { sessionStorage.setItem('recast-poured', '1'); } catch { /* private mode */ }
    const t = setTimeout(() => setShow(false), prefersReducedMotion() ? 300 : 1850);
    return () => clearTimeout(t);
  }, [show]);
  const letters = 'RECAST'.split('');
  const reduced = prefersReducedMotion();
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[400] grid place-items-center bg-obsidian"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.7, ease: EASE }}
          role="status" aria-label="Loading RECAST"
        >
          <div className="flex gap-[0.04em] display text-[clamp(4rem,14vw,11rem)]">
            {letters.map((l, i) => (
              <span key={i} className="relative inline-block">
                {/* the mould */}
                <span style={{ WebkitTextStroke: '1.5px #2A2C31', color: 'transparent' }}>{l}</span>
                {/* the pour */}
                <motion.span
                  className="absolute inset-0"
                  style={{ backgroundImage: 'linear-gradient(180deg,#FFB347,#FF6A1A)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}
                  initial={{ clipPath: reduced ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)', filter: 'drop-shadow(0 0 18px rgba(255,106,26,.9))' }}
                  animate={{ clipPath: 'inset(0% 0 0 0)', filter: 'drop-shadow(0 0 0px rgba(255,106,26,0))' }}
                  transition={{ clipPath: { duration: 0.5, ease: EASE, delay: 0.1 + i * 0.1 }, filter: { duration: 0.6, delay: 1 + i * 0.04 } }}
                >{l}</motion.span>
                {/* cooling to bone */}
                <motion.span className="absolute inset-0 text-bone" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 1.15 + i * 0.05 }}>{l}</motion.span>
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
