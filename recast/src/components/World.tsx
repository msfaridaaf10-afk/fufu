import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { ambient } from '../lib/sound';

export type World = 'dark' | 'light';
const Ctx = createContext<{ world: World; setWorld: (w: World) => void }>({ world: 'dark', setWorld: () => {} });

export function WorldProvider({ children }: { children: ReactNode }) {
  const [world, setWorld] = useState<World>('dark');
  useEffect(() => {
    document.documentElement.style.setProperty('--page-bg', world === 'dark' ? '#0A0A0B' : '#F5F0E8');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', world === 'dark' ? '#0A0A0B' : '#F5F0E8');
    ambient.setWorld(world);
  }, [world]);
  return <Ctx.Provider value={{ world, setWorld }}>{children}</Ctx.Provider>;
}
export const useWorld = () => useContext(Ctx);

/** Pages declare their starting world. */
export function usePageWorld(w: World) {
  const { setWorld } = useWorld();
  useEffect(() => { setWorld(w); }, [w, setWorld]);
}

/** Keeps the nav (and ambient sound) in step with whichever world is under the top of the screen. */
export function useWorldSensor() {
  const { setWorld } = useWorld();
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const els = document.elementsFromPoint(window.innerWidth / 2, 90);
      for (const el of els) {
        if (el.closest('header')) continue;
        const w = el.closest('.world-dark, .world-light, [data-world]') as HTMLElement | null;
        if (!w) continue;
        const v = w.dataset.world ?? (w.classList.contains('world-dark') ? 'dark' : 'light');
        setWorld(v === 'dark' ? 'dark' : 'light');
        return;
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(check); };
    window.addEventListener('scroll', on, { passive: true });
    const t = setTimeout(check, 200);
    return () => { window.removeEventListener('scroll', on); clearTimeout(t); cancelAnimationFrame(raf); };
  }, [setWorld]);
}
