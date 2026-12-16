/** RECAST wordmark: the "A" is a pot (lid apex, rim crossbar with handles). Drips molten on hover. */
export function Logo({ className = '', size = 26 }: { className?: string; size?: number }) {
  return (
    <span className={`logo group inline-flex items-end select-none ${className}`} style={{ fontSize: size, lineHeight: 1 }} aria-label="RECAST">
      <span aria-hidden className="display tracking-[0.02em]" style={{ lineHeight: 0.85 }}>REC</span>
      <svg aria-hidden viewBox="0 0 40 52" style={{ height: '0.85em', width: 'auto', margin: '0 0.02em', overflow: 'visible' }}>
        <defs>
          <linearGradient id="logo-metal" x1="0" x2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity=".75" />
            <stop offset=".45" stopColor="currentColor" />
            <stop offset=".6" stopColor="currentColor" stopOpacity=".85" />
            <stop offset="1" stopColor="currentColor" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="4.5" r="3.6" fill="#FF6A1A" />
        <path d="M20 8 L36.5 52 H27.6 L24.6 43 H15.4 L12.4 52 H3.5 Z M20 21.5 L16.9 34.2 H23.1 Z" fill="url(#logo-metal)" fillRule="evenodd" />
        <rect x="0" y="34.2" width="40" height="5" rx="2.5" fill="currentColor" />
        <path className="logo-drip" d="M31 39.2 q1.6 4 0 7 a2.2 2.2 0 1 1 -2.4 -2.5 q1.6 -2 2.4 -4.5z" fill="#FF6A1A" />
      </svg>
      <span aria-hidden className="display tracking-[0.02em]" style={{ lineHeight: 0.85 }}>ST</span>
    </span>
  );
}
