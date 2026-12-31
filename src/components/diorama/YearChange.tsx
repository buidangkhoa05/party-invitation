import '../../transition.css';
import { GallopingHorse, RearingHorse } from './Horse';
import { FolkCloud } from './Stage';

export type IntroPhase = 'idle' | 'playing' | 'done';

// The wavy front of the fire that sweeps the old year away (stage coordinates).
const FRONT = 'M440 250 C500 330 410 390 465 470 C520 550 410 620 462 700 C510 780 420 840 450 920';

/** Old-year sunset: covers the new-year scene until the fire sweeps across it. */
export function OldYearScene() {
  return (
    <g>
      <defs>
        <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c1650" />
          <stop offset="45%" stopColor="#8e2c57" />
          <stop offset="75%" stopColor="#e0602f" />
          <stop offset="100%" stopColor="#ffb13d" />
        </linearGradient>
        <radialGradient id="duskSun">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="60%" stopColor="#ffb02e" />
          <stop offset="100%" stopColor="#ff7a1f" />
        </radialGradient>
        <clipPath id="oldYearClip">
          <path className="tl-wipe" d={`${FRONT} L1400 920 L1400 250 Z`} />
        </clipPath>
      </defs>

      <g clipPath="url(#oldYearClip)">
        <rect x="440" y="250" width="680" height="680" fill="url(#duskSky)" />
        <g className="tl-sun">
          <circle cx="900" cy="690" r="122" fill="#ffd36a" opacity="0.22" />
          <circle cx="900" cy="690" r="88" fill="url(#duskSun)" />
        </g>
        {[[560, 380], [640, 330], [724, 408], [830, 345], [930, 390], [1000, 470], [590, 470], [770, 310]].map(([x, y], i) => (
          <path
            key={x}
            className="anim-twinkle"
            style={{ animationDelay: `${i * 0.35}s` }}
            d={`M${x} ${y - 11} L${x + 3} ${y - 3} L${x + 11} ${y} L${x + 3} ${y + 3} L${x} ${y + 11} L${x - 3} ${y + 3} L${x - 11} ${y} L${x - 3} ${y - 3} Z`}
            fill="#ffe9a8"
          />
        ))}
        <FolkCloud x={590} y={430} fill="#b9466a" s={1.5} className="tl-drift" />
        <FolkCloud x={950} y={520} fill="#d9663f" s={1.1} className="tl-drift-back" />
        <path d="M440 760 C540 690 620 720 700 765 C800 700 900 690 1100 770 L1100 930 L440 930 Z" fill="#6b2744" stroke={'#e3ad45'} strokeWidth="3" />
        <path d="M440 828 C600 790 720 850 860 825 C960 808 1030 830 1100 818 L1100 930 L440 930 Z" fill="#43172f" stroke={'#e3ad45'} strokeWidth="3" />
        {/* leaves of the old year drifting down */}
        {[540, 615, 690, 790, 880, 955, 1015].map((x, i) => (
          <g key={x} transform={`translate(${x} 300)`}>
            <path
              className="tl-leaf"
              style={{ animationDelay: `${-i * 0.8}s` }}
              d="M0 -12 C10 -6 10 6 0 12 C-10 6 -10 -6 0 -12 Z"
              fill={i % 2 ? '#ffb13d' : '#e8572a'}
            />
          </g>
        ))}
      </g>
    </g>
  );
}

/** The horse rears, then gallops off with the fire front chasing it. */
export function HorseFarewell({ phase }: { phase: IntroPhase }) {
  return (
    <g>
      <g className="tl-fire" pointerEvents="none">
        <path d={FRONT} fill="none" stroke="#c9141f" strokeWidth="70" strokeLinecap="round" opacity="0.55" />
        <path className="hm-flicker" d={FRONT} fill="none" stroke="#ff6a1f" strokeWidth="42" strokeLinecap="round" />
        <path d={FRONT} fill="none" stroke="#ffd83c" strokeWidth="16" strokeLinecap="round" />
        {[300, 392, 486, 575, 668, 760, 850].map((y, i) => (
          <circle key={y} className="tl-ember" style={{ animationDelay: `${-i * 0.13}s` }} cx={430 + (i % 2) * 24} cy={y} r={7 - (i % 3)} fill="#ffe27a" />
        ))}
      </g>

      {/* drawn in a 560 x 470 box whose ground is y = 440 */}
      <g transform="translate(512 374) scale(0.98)">
        <g className="tl-rear">
          <RearingHorse />
        </g>
        {phase === 'playing' && (
          <g className="tl-gallop">
            <GallopingHorse />
          </g>
        )}
      </g>
    </g>
  );
}

/** Goodbye ribbon below the stage; sits outside the circular clip. */
export function FarewellRibbon() {
  return (
    <g className="tl-bye" pointerEvents="none">
      <path d="M548 872 H988 L962 904 L988 936 H548 L574 904 Z" fill="#a80f1b" stroke="#e3ad45" strokeWidth="5" strokeLinejoin="round" />
      <text x="768" y="916" textAnchor="middle" fontFamily="Playfair Display, serif" fontWeight="700" fontSize="36" fill="#ffe9b8">
        Tạm biệt Bính Ngọ
      </text>
    </g>
  );
}

/** "2026 → 2027" at the stroke of the new year. */
export function YearBanner() {
  const text = { textAnchor: 'middle' as const, fontFamily: 'Playfair Display, serif', fontWeight: 700, stroke: '#7a0b15', paintOrder: 'stroke' };
  return (
    <g pointerEvents="none">
      <text className="tl-year-old" x="768" y="600" fontSize="118" fill="#ffd9a0" strokeWidth="12" {...text}>
        2026
      </text>
      <text className="tl-year-new" x="768" y="600" fontSize="132" fill="#ffe58a" strokeWidth="14" {...text}>
        2027
      </text>
    </g>
  );
}
