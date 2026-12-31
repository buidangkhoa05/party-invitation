// Slow clouds and twinkling stars behind the card content.
const STARS = [
  [4, 14, 16], [11, 78, 11], [17, 8, 9], [44, 6, 13], [52, 88, 10], [58, 16, 17], [63, 46, 9],
  [68, 9, 11], [86, 13, 15], [93, 38, 10], [89, 82, 14], [37, 93, 9], [2, 52, 10], [96, 66, 12],
];
const CLOUDS = [
  { top: '9%', width: 170, seconds: 46, delay: -8, opacity: 0.2 },
  { top: '34%', width: 120, seconds: 62, delay: -40, opacity: 0.13 },
  { top: '68%', width: 200, seconds: 54, delay: -24, opacity: 0.15 },
  { top: '84%', width: 130, seconds: 40, delay: -33, opacity: 0.2 },
];

export function AmbientSky() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {CLOUDS.map((c) => (
        <svg
          key={c.top}
          className="sky-cloud"
          viewBox="0 0 120 56"
          width={c.width}
          style={{ top: c.top, opacity: c.opacity, animationDuration: `${c.seconds}s`, animationDelay: `${c.delay}s` }}
        >
          <path d="M14 46 C0 44 2 26 20 28 C18 10 48 6 56 22 C66 8 94 14 90 32 C108 28 120 40 108 46 Z" fill="#ffe9b8" />
          <path d="M42 40 C30 40 30 24 44 24 C54 24 54 37 45 36 C40 36 40 31 44 31" fill="none" stroke="#c88a2e" strokeWidth="3" strokeLinecap="round" />
        </svg>
      ))}
      {STARS.map(([x, y, size], i) => (
        <svg
          key={`${x}-${y}`}
          className="sky-star"
          viewBox="-10 -10 20 20"
          width={size}
          height={size}
          style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${(i * 0.43) % 2.6}s` }}
        >
          <path d="M0 -10 L2.4 -2.4 L10 0 L2.4 2.4 L0 10 L-2.4 2.4 L-10 0 L-2.4 -2.4 Z" fill="#ffe9a8" />
        </svg>
      ))}
      <span className="sky-shoot" />
    </div>
  );
}
