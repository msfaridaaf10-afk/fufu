/* Custom line-and-fill SVG illustrations.
   Dark world: graphite + lead pink. Light world: ink + molten + certified green. */
import type { CSSProperties } from 'react';

type P = { className?: string; dark?: boolean; title?: string; style?: CSSProperties };

const pal = (dark?: boolean) => dark
  ? { line: '#A8ADB5', fill: '#16171A', fill2: '#2A2C31', accent: '#FF2E88', accent2: '#FF2E88', bg: '#0A0A0B' }
  : { line: '#111214', fill: '#FFFFFF', fill2: '#ECE6DB', accent: '#FF6A1A', accent2: '#2FCB89', bg: '#F5F0E8' };

function Svg({ title, className, style, viewBox, children }: { title?: string; className?: string; style?: CSSProperties; viewBox: string; children: React.ReactNode }) {
  return (
    <svg viewBox={viewBox} className={className} style={style} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

/** Side view of a cast aluminium pot. state: plain | lead | safe */
export function PotArt({ className, title, state = 'plain', dark = true, style }: P & { state?: 'plain' | 'lead' | 'safe' | 'molten' }) {
  const c = pal(dark);
  const body = state === 'molten' ? 'url(#pa-molten)' : 'url(#pa-metal' + (dark ? 'd' : 'l') + ')';
  return (
    <Svg viewBox="0 0 240 180" className={className} title={title} style={style}>
      <defs>
        <linearGradient id="pa-metald" x1="0" x2="1"><stop offset="0" stopColor="#3a3d43" /><stop offset=".35" stopColor="#8d929a" /><stop offset=".5" stopColor="#c9ccd1" /><stop offset=".7" stopColor="#5b5f66" /><stop offset="1" stopColor="#2a2c31" /></linearGradient>
        <linearGradient id="pa-metall" x1="0" x2="1"><stop offset="0" stopColor="#9aa0a8" /><stop offset=".35" stopColor="#dfe2e6" /><stop offset=".5" stopColor="#ffffff" /><stop offset=".7" stopColor="#c3c7cd" /><stop offset="1" stopColor="#8b9098" /></linearGradient>
        <linearGradient id="pa-molten" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FFB347" /><stop offset="1" stopColor="#FF6A1A" /></linearGradient>
        <radialGradient id={`pa-glow-${state}`}><stop offset="0" stopColor={state === 'safe' ? '#2FCB89' : '#FF2E88'} stopOpacity=".55" /><stop offset="1" stopColor={state === 'safe' ? '#2FCB89' : '#FF2E88'} stopOpacity="0" /></radialGradient>
      </defs>
      {(state === 'lead' || state === 'safe') && <ellipse cx="120" cy="110" rx="118" ry="70" fill={`url(#pa-glow-${state})`} />}
      {/* handles */}
      <path d="M38 62 h-18 a8 8 0 0 0 0 16 h18" stroke={c.line} strokeWidth="5" />
      <path d="M202 62 h18 a8 8 0 0 1 0 16 h-18" stroke={c.line} strokeWidth="5" />
      {/* body */}
      <path d="M36 56 h168 l-10 92 a18 18 0 0 1 -18 16 H64 a18 18 0 0 1 -18 -16 z" fill={body} stroke={c.line} strokeWidth="2" />
      {/* brushed lines */}
      {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M${52 + i * 3} ${80 + i * 12} H${188 - i * 3}`} stroke="#fff" strokeOpacity=".12" />)}
      {/* rim */}
      <rect x="28" y="48" width="184" height="12" rx="6" fill={dark ? '#c9ccd1' : '#e9ebee'} stroke={c.line} strokeWidth="2" />
      {state === 'lead' && [[80, 100], [130, 120], [160, 92], [100, 140], [150, 146], [70, 128]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill="#FF2E88" />)}
      {state === 'safe' && (
        <g transform="translate(120 106)">
          <circle r="22" fill="#2FCB89" />
          <path d="M-9 0 l6 6 l12 -13" stroke="#0A0A0B" strokeWidth="4.5" />
        </g>
      )}
    </Svg>
  );
}

export function FamilyArt({ className, dark, title }: P) {
  const c = pal(dark);
  return (
    <Svg viewBox="0 0 200 150" className={className} title={title}>
      <circle cx="148" cy="38" r="14" fill={c.fill2} stroke={c.line} strokeWidth="2" />
      <path d="M126 140 v-46 a22 22 0 0 1 44 0 v46" fill={c.fill2} stroke={c.line} strokeWidth="2" />
      <circle cx="62" cy="34" r="18" fill={c.fill} stroke={c.line} strokeWidth="2" />
      <path d="M32 140 v-52 a30 30 0 0 1 60 0 v52" fill={c.fill} stroke={c.line} strokeWidth="2" />
      <path d="M66 96 h70 l-6 34 a8 8 0 0 1 -8 7 h-42 a8 8 0 0 1 -8 -7 z" fill={c.accent} stroke={c.line} strokeWidth="2" />
      <path d="M62 92 h78" stroke={c.line} strokeWidth="5" />
      <path d="M86 84 q4 -8 0 -14 M100 84 q4 -8 0 -14 M114 84 q4 -8 0 -14" stroke={c.line} strokeWidth="1.5" opacity=".6" />
    </Svg>
  );
}

export function SchoolArt({ className, dark, title }: P) {
  const c = pal(dark);
  return (
    <Svg viewBox="0 0 200 150" className={className} title={title}>
      <path d="M20 140 V64 L100 22 L180 64 V140 Z" fill={c.fill} stroke={c.line} strokeWidth="2" />
      <rect x="84" y="96" width="32" height="44" fill={c.fill2} stroke={c.line} strokeWidth="2" />
      <circle cx="100" cy="64" r="12" fill={c.fill2} stroke={c.line} strokeWidth="2" />
      <path d="M100 58 v6 l4 3" stroke={c.line} strokeWidth="2" />
      {[34, 140].map(x => <rect key={x} x={x} y="84" width="26" height="22" rx="2" fill={c.fill2} stroke={c.line} strokeWidth="2" />)}
      <path d="M100 22 V6 h18 v8 h-18" stroke={c.line} strokeWidth="2" fill={c.accent2} />
      {[44, 66, 134, 156].map((x, i) => <ellipse key={x} cx={x} cy="128" rx="9" ry="6" fill={i % 2 ? c.accent2 : c.accent} stroke={c.line} strokeWidth="1.5" />)}
    </Svg>
  );
}

export function MakerArt({ className, dark, title }: P) {
  const c = pal(dark);
  return (
    <Svg viewBox="0 0 200 150" className={className} title={title}>
      <path d="M30 140 V70 a40 40 0 0 1 80 0 v70 z" fill={c.fill2} stroke={c.line} strokeWidth="2" />
      <path d="M48 140 v-40 a22 22 0 0 1 44 0 v40" fill={dark ? '#2A2C31' : '#111214'} />
      <path d="M58 132 q12 -34 24 0 z" fill={c.accent} />
      <path d="M62 132 q8 -18 16 0 z" fill="#FFB347" />
      <path d="M70 30 v-20 M60 22 q10 -16 20 0" stroke={c.line} strokeWidth="2" opacity=".5" />
      <path d="M118 86 l46 -26" stroke={c.line} strokeWidth="5" />
      <path d="M158 54 a14 14 0 1 0 22 18 z" fill={c.fill} stroke={c.line} strokeWidth="2" />
      <path d="M170 76 q2 10 0 18" stroke={c.accent} strokeWidth="4" />
      <rect x="128" y="112" width="52" height="16" rx="3" fill={c.fill} stroke={c.line} strokeWidth="2" />
      <path d="M128 112 l8 -8 h36 l8 8" fill={c.fill2} stroke={c.line} strokeWidth="2" />
    </Svg>
  );
}

export function FunderArt({ className, dark, title }: P) {
  const c = pal(dark);
  return (
    <Svg viewBox="0 0 200 150" className={className} title={title}>
      <circle cx="78" cy="74" r="50" fill={c.fill} stroke={c.line} strokeWidth="2" />
      <path d="M28 74 h100 M78 24 v100 M78 24 a28 50 0 0 1 0 100 a28 50 0 0 1 0 -100" stroke={c.line} strokeWidth="1.5" />
      <path d="M38 48 q40 10 80 0 M38 100 q40 -10 80 0" stroke={c.line} strokeWidth="1.5" />
      <circle cx="74" cy="84" r="5" fill={c.accent} />
      {[0, 1, 2, 3].map(i => <rect key={i} x={140 + i * 12} y={120 - (i + 1) * 18} width="9" height={(i + 1) * 18} rx="2" fill={i === 3 ? c.accent2 : c.fill2} stroke={c.line} strokeWidth="1.5" />)}
      <path d="M136 130 h56" stroke={c.line} strokeWidth="2" />
    </Svg>
  );
}

export function ChildArt({ className, title, dark = true }: P) {
  const c = pal(dark);
  return (
    <Svg viewBox="0 0 120 200" className={className} title={title}>
      <circle cx="60" cy="40" r="26" fill={c.fill2} stroke={c.line} strokeWidth="2" />
      <path d="M60 30 q-12 -14 -24 -4" stroke={c.line} strokeWidth="2" />
      <path d="M26 196 v-80 a34 34 0 0 1 68 0 v80" fill={c.fill2} stroke={c.line} strokeWidth="2" />
      <path d="M46 196 v-40 M74 196 v-40" stroke={c.line} strokeWidth="2" opacity=".5" />
    </Svg>
  );
}

export function BowlArt({ className, dark = true, title, lead = 0 }: P & { lead?: number }) {
  const c = pal(dark);
  return (
    <Svg viewBox="0 0 200 120" className={className} title={title}>
      <path d="M20 50 h160 a80 60 0 0 1 -160 0z" fill={c.fill2} stroke={c.line} strokeWidth="2" />
      <ellipse cx="100" cy="50" rx="80" ry="12" fill={dark ? '#3b2a1c' : '#F3C892'} stroke={c.line} strokeWidth="2" />
      {Array.from({ length: Math.round(lead * 24) }).map((_, i) => (
        <circle key={i} cx={36 + ((i * 47) % 128)} cy={44 + ((i * 13) % 12)} r="2.4" fill="#FF2E88" />
      ))}
      <path d="M80 30 q6 -10 0 -20 M100 30 q6 -10 0 -20 M120 30 q6 -10 0 -20" stroke={c.line} strokeWidth="1.5" opacity=".5" />
    </Svg>
  );
}

export function StallArt({ className, dark, title }: P) {
  const c = pal(dark);
  return (
    <Svg viewBox="0 0 240 170" className={className} title={title}>
      <path d="M20 50 L40 14 H200 L220 50 Z" fill={c.accent} stroke={c.line} strokeWidth="2" />
      {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${20 + i * 40} 50 q20 18 40 0`} fill={i % 2 ? c.fill : c.accent} stroke={c.line} strokeWidth="2" />)}
      <path d="M34 60 V160 M206 60 V160" stroke={c.line} strokeWidth="3" />
      <rect x="24" y="110" width="192" height="14" rx="3" fill={c.fill2} stroke={c.line} strokeWidth="2" />
      <text x="120" y="38" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="16" fill={dark ? '#0A0A0B' : '#111214'} letterSpacing="2">FREE POT TEST</text>
      <g transform="translate(46 80) scale(.22)"><PotInline /></g>
      <g transform="translate(130 80) scale(.22)"><PotInline safe /></g>
    </Svg>
  );
}
function PotInline({ safe }: { safe?: boolean }) {
  return (
    <g>
      <path d="M36 56 h168 l-10 92 a18 18 0 0 1 -18 16 H64 a18 18 0 0 1 -18 -16 z" fill="#d5d8dc" stroke="#111214" strokeWidth="6" />
      <rect x="28" y="48" width="184" height="12" rx="6" fill="#fff" stroke="#111214" strokeWidth="6" />
      {safe && <circle cx="120" cy="106" r="24" fill="#2FCB89" stroke="#111214" strokeWidth="5" />}
    </g>
  );
}

export function QRPotArt({ className, title }: P) {
  return (
    <Svg viewBox="0 0 240 180" className={className} title={title}>
      <PotInline />
      <g transform="translate(96 82)">
        <rect width="48" height="48" rx="4" fill="#fff" stroke="#111214" strokeWidth="2" />
        {[[4, 4], [30, 4], [4, 30]].map(([x, y], i) => <rect key={i} x={x} y={y} width="14" height="14" fill="none" stroke="#111214" strokeWidth="3" />)}
        {[[24, 24], [30, 30], [36, 24], [24, 36], [36, 38]].map(([x, y], i) => <rect key={i} x={x} y={y} width="5" height="5" fill="#111214" />)}
      </g>
      <circle cx="196" cy="40" r="18" fill="#2FCB89" stroke="#111214" strokeWidth="2" />
      <path d="M188 40 l5 5 l10 -11" stroke="#111214" strokeWidth="3" />
    </Svg>
  );
}

export function SmelterArt({ className, dark, title }: P) {
  const c = pal(dark);
  return (
    <Svg viewBox="0 0 240 170" className={className} title={title}>
      <rect x="20" y="70" width="110" height="90" fill={c.fill2} stroke={c.line} strokeWidth="2" />
      <rect x="40" y="20" width="22" height="50" fill={c.fill2} stroke={c.line} strokeWidth="2" />
      <rect x="80" y="34" width="22" height="36" fill={c.fill2} stroke={c.line} strokeWidth="2" />
      <path d="M50 16 q8 -10 0 -14 M92 30 q8 -10 0 -14" stroke={c.line} opacity=".5" strokeWidth="2" />
      <rect x="44" y="110" width="60" height="50" fill={dark ? '#2A2C31' : '#111214'} />
      <path d="M54 160 q20 -40 40 0z" fill={c.accent} />
      {/* car part (not food) */}
      <g transform="translate(150 96)">
        <circle cx="36" cy="32" r="30" fill={c.fill} stroke={c.line} strokeWidth="2" />
        <circle cx="36" cy="32" r="12" fill={c.fill2} stroke={c.line} strokeWidth="2" />
        {[0, 60, 120, 180, 240, 300].map(a => <circle key={a} cx={36 + 21 * Math.cos(a * Math.PI / 180)} cy={32 + 21 * Math.sin(a * Math.PI / 180)} r="3" fill={c.line} />)}
      </g>
      <path d="M134 120 h18" stroke={c.line} strokeWidth="2" markerEnd="" />
    </Svg>
  );
}

export function IngotArt({ className, dark, title }: P) {
  const c = pal(dark);
  return (
    <Svg viewBox="0 0 240 170" className={className} title={title}>
      {[[30, 110], [100, 110], [65, 76]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 40 L14 0 H96 L110 40 Z" fill="url(#ing)" stroke={c.line} strokeWidth="2" />
          <path d="M14 0 L20 -8 H90 L96 0" fill={c.fill} stroke={c.line} strokeWidth="2" />
        </g>
      ))}
      <defs><linearGradient id="ing" x1="0" x2="1"><stop offset="0" stopColor="#b8bcc2" /><stop offset=".5" stopColor="#fff" /><stop offset="1" stopColor="#a2a7ae" /></linearGradient></defs>
      <circle cx="200" cy="44" r="22" fill={c.accent2} stroke={c.line} strokeWidth="2" />
      <text x="200" y="49" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700" fill="#0A0A0B">Pb 0</text>
    </Svg>
  );
}

export function TestArt({ className, dark, title }: P) {
  const c = pal(dark);
  return (
    <Svg viewBox="0 0 240 170" className={className} title={title}>
      <g transform="translate(10 40) scale(.55)"><PotInline /></g>
      {/* XRF gun */}
      <path d="M150 50 h58 a10 10 0 0 1 10 10 v20 a10 10 0 0 1 -10 10 h-24 l-8 46 h-20 l6 -46 h-12 z" fill={c.fill} stroke={c.line} strokeWidth="2" />
      <rect x="168" y="58" width="36" height="20" rx="3" fill={dark ? '#0A0A0B' : '#111214'} />
      <text x="186" y="72" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={c.accent2}>XRF</text>
      <path d="M150 70 l-30 10" stroke={c.accent} strokeWidth="2" strokeDasharray="4 4" />
      {/* swab */}
      <path d="M40 150 l60 -40" stroke={c.line} strokeWidth="3" />
      <ellipse cx="102" cy="108" rx="6" ry="9" transform="rotate(55 102 108)" fill="#FF2E88" stroke={c.line} strokeWidth="1.5" />
    </Svg>
  );
}

export function CreditArt({ className, dark, title }: P) {
  const c = pal(dark);
  return (
    <Svg viewBox="0 0 240 170" className={className} title={title}>
      <g transform="translate(6 56) scale(.42)"><PotInline /></g>
      <path d="M112 96 h28 m-10 -10 l10 10 l-10 10" stroke={c.line} strokeWidth="3" />
      <rect x="148" y="58" width="80" height="56" rx="10" fill={c.accent} stroke={c.line} strokeWidth="2" />
      <text x="188" y="84" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="16" fill="#111214" letterSpacing="1">CREDIT</text>
      <text x="188" y="102" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#111214">by weight</text>
    </Svg>
  );
}
