import { lazy, Suspense, useEffect, useState, type MutableRefObject } from 'react';
import { use3D } from '../lib/motion';
import { BowlArt, PotArt } from './Illustrations';
import { DotMap } from './DotMap';
import type { DotState } from '../three/Globe';

const PotScene = lazy(() => import('../three/PotScene'));
const Globe = lazy(() => import('../three/Globe'));

/** Static fallback that still tells the story from the same progress value. */
function PotFallback({ progress, variant }: { progress: MutableRefObject<number>; variant: 'hero' | 'closing' }) {
  const [p, setP] = useState(0);
  useEffect(() => { let r = 0; const tick = () => { setP(progress.current); r = requestAnimationFrame(tick); }; r = requestAnimationFrame(tick); return () => cancelAnimationFrame(r); }, [progress]);
  const state = p < 0.14 ? 'plain' : p < 0.58 ? 'lead' : p < 0.82 ? 'molten' : 'safe';
  const lead = variant === 'hero' ? Math.min(1, Math.max(0, (p - 0.25) / 0.2)) * (p < 0.62 ? 1 : 0) : 0;
  const rest = variant === 'hero' ? 1 - Math.min(1, p / 0.12) : 0;
  return (
    <div className="relative grid h-full w-full place-items-center">
      <PotArt dark state={state} className="w-[min(80vw,560px)] transition-[opacity] duration-700" style={{ transform: window.innerWidth < 768 ? `translateY(${-rest * 22}svh) scale(${1 - rest * 0.25})` : `translateX(${rest * 24}vw)` }} title="An aluminium cooking pot" />
      {variant === 'hero' && lead > 0 && <BowlArt dark lead={lead} className="absolute bottom-[12%] right-[8%] w-[min(34vw,240px)]" title="A bowl of food" />}
    </div>
  );
}

export function PotStage({ progress, variant = 'hero', className = '' }: { progress: MutableRefObject<number>; variant?: 'hero' | 'closing'; className?: string }) {
  const ok = use3D();
  return (
    <div className={className}>
      {ok ? (
        <Suspense fallback={<PotFallback progress={progress} variant={variant} />}>
          <PotScene progress={progress} variant={variant} className="!h-full !w-full" />
        </Suspense>
      ) : <PotFallback progress={progress} variant={variant} />}
    </div>
  );
}

export function GlobeStage({ states, arcs, spin, focusLon, onHover, className = '', title }: {
  states: MutableRefObject<Record<string, DotState>>;
  arcs?: { to: [number, number]; live: boolean }[];
  spin?: boolean;
  focusLon?: MutableRefObject<number | null>;
  onHover?: (id: string | null, x: number, y: number) => void;
  className?: string;
  title: string;
}) {
  const ok = use3D();
  // fallback re-renders a flat map when states change
  const [, force] = useState(0);
  useEffect(() => { if (ok) return; const i = setInterval(() => force(x => x + 1), 400); return () => clearInterval(i); }, [ok]);
  return (
    <div className={className} role="img" aria-label={title}>
      {ok ? (
        <Suspense fallback={null}>
          <Globe states={states} arcs={arcs} spin={spin} focusLon={focusLon} onHover={onHover} className="!h-full !w-full" />
        </Suspense>
      ) : (
        <div className="grid h-full place-items-center"><DotMap states={{ ...states.current }} title={title} className="w-full" /></div>
      )}
    </div>
  );
}
