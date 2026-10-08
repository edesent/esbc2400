/**
 * The signature: a night sky with one star rising and glowing in the
 * east. "We have seen his star in the east, and are come to worship him."
 */
const dots = [
  [6, 18, 1.1], [14, 40, 0.8], [22, 12, 1.4], [31, 30, 0.9], [38, 8, 1], [47, 24, 0.7], [55, 14, 1.2],
  [61, 36, 0.8], [8, 56, 0.9], [19, 66, 0.7], [33, 52, 1.1], [44, 62, 0.8], [52, 46, 0.9], [27, 78, 0.6],
  [58, 70, 1], [12, 82, 0.8], [40, 84, 0.7], [64, 58, 0.6], [3, 34, 0.7], [49, 6, 0.9],
];

export default function EasternStar({ className = "", withStar = true }: { className?: string; withStar?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <radialGradient id="es-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff6d8" stopOpacity="0.95" />
          <stop offset="0.25" stopColor="#f7c04f" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f7c04f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="es-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1230" />
          <stop offset="0.7" stopColor="#151e42" />
          <stop offset="1" stopColor="#2c3d72" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="url(#es-sky)" />
      {dots.map(([x, y, r], n) => (
        <circle
          key={n}
          cx={x}
          cy={y}
          r={r * 0.28}
          fill="#fff"
          className="twinkle"
          style={{ animationDelay: `${(n * 0.37) % 3.2}s` }}
        />
      ))}
      {withStar && (
        <g className="east-star">
          <circle cx="80" cy="22" r="16" fill="url(#es-halo)" className="halo" />
          {/* long cross-shaped rays */}
          <path d="M80 6 L80.5 21.5 L80 38 L79.5 21.5 Z" fill="#fff6d8" opacity="0.9" />
          <path d="M66 22 L79.5 22.4 L94 22 L79.5 21.6 Z" fill="#fff6d8" opacity="0.8" />
          <path
            fill="#fff"
            d="M80 16.2l1.55 3.45 3.75.38-2.8 2.52.78 3.69L80 24.35l-3.28 1.9.78-3.69-2.8-2.52 3.75-.38L80 16.2z"
          />
        </g>
      )}
    </svg>
  );
}

/** The star on its own, for placing beside the year count. */
export function RisingStar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="62 4 36 36" className={className} aria-hidden>
      <defs>
        <radialGradient id="rs-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff6d8" stopOpacity="0.95" />
          <stop offset="0.25" stopColor="#f7c04f" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f7c04f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="east-star">
        <circle cx="80" cy="22" r="16" fill="url(#rs-halo)" className="halo" />
        <path d="M80 6 L80.5 21.5 L80 38 L79.5 21.5 Z" fill="#fff6d8" opacity="0.9" />
        <path d="M64 22 L79.5 22.4 L96 22 L79.5 21.6 Z" fill="#fff6d8" opacity="0.8" />
        <path
          fill="#fff"
          d="M80 16.2l1.55 3.45 3.75.38-2.8 2.52.78 3.69L80 24.35l-3.28 1.9.78-3.69-2.8-2.52 3.75-.38L80 16.2z"
        />
      </g>
    </svg>
  );
}
