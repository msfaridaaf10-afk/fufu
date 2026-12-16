import { memo } from 'react';
import { DOTS } from '../data/geo';
import type { DotState } from '../three/Globe';

const W = 1000, H = 420;
export const project = (lon: number, lat: number): [number, number] => [((lon + 180) / 360) * W, ((80 - lat) / 140) * H];

const FILL: Record<DotState, string> = { none: '#2A2C31', lead: '#FF2E88', safe: '#2FCB89', home: '#FF6A1A' };

/** Flat dot-matrix world map. Countries change colour by state. */
export const DotMap = memo(function DotMap({ states, className = '', title, light = false, pulse = [], viewBox }: { states: Record<string, DotState>; className?: string; title: string; light?: boolean; pulse?: [number, number][]; viewBox?: string }) {
  return (
    <svg viewBox={viewBox ?? `0 0 ${W} ${H}`} className={className} role="img" aria-label={title}>
      <defs>
        <filter id="dm-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      {DOTS.map(([lon, lat, id], i) => {
        const s = states[id] ?? 'none';
        const [x, y] = project(lon, lat);
        return (
          <circle key={i} cx={x} cy={y} r={s === 'none' ? 2.3 : 3}
            fill={s === 'none' ? (light ? '#D6CFC3' : FILL.none) : FILL[s]}
            filter={s === 'none' ? undefined : 'url(#dm-glow)'}
            style={{ transition: 'fill .8s cubic-bezier(.16,1,.3,1), r .8s' }} />
        );
      })}
      {pulse.map(([lon, lat], i) => {
        const [x, y] = project(lon, lat);
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="5" fill="#FF6A1A" />
            <circle cx={x} cy={y} r="5" fill="none" stroke="#FF6A1A" strokeWidth="1.5">
              <animate attributeName="r" from="5" to="22" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" from="1" to="0" dur="2s" repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}
    </svg>
  );
});
