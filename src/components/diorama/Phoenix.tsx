import { fmt, offset, Pt, sampleSpine } from './geometry';

// Units are the reference crop at 2.5x: design = (880, 110) + p * 0.4
const EDGE = '#a8500c';

/** Long pointed flight feather from the wing root toward a tip. */
function Feather({ from, to, w, fill }: { from: Pt; to: Pt; w: number; fill: string }) {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const a = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  return (
    <g transform={`translate(${from[0]} ${from[1]}) rotate(${a.toFixed(1)})`}>
      <path
        d={`M0 0 C${len * 0.3} ${-w} ${len * 0.72} ${-w * 0.8} ${len} 0 C${len * 0.72} ${w * 0.8} ${len * 0.3} ${w} 0 0 Z`}
        fill={fill}
        stroke={EDGE}
        strokeWidth="2.5"
      />
      <path d={`M${len * 0.3} 0 L${len * 0.86} 0`} stroke="#fff0b8" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** A tail plume: a curved quill lined with paired leaflets. */
const PLUMES: { pts: Pt[]; c: string }[] = [
  { pts: [[400, 540], [395, 660], [425, 790], [500, 905]], c: '#e0392b' },
  { pts: [[420, 530], [440, 690], [505, 800], [560, 990]], c: '#159c8e' },
  { pts: [[440, 520], [495, 650], [580, 800], [570, 1085]], c: '#f7941d' },
  { pts: [[460, 515], [560, 660], [640, 800], [645, 1040]], c: '#159c8e' },
  { pts: [[480, 505], [600, 620], [690, 760], [695, 960]], c: '#e0392b' },
  { pts: [[500, 500], [610, 545], [700, 660], [735, 850]], c: '#c6196c' },
];

const plumeGeometry = PLUMES.map((p) => ({ ...p, samples: sampleSpine(p.pts, 26) }));

const EYES: Pt[] = [[455, 945], [525, 1020], [562, 1125], [645, 1078], [690, 1000]];

const CREST: { to: Pt; c: string }[] = [
  { to: [162, 125], c: '#1f9d55' },
  { to: [218, 152], c: '#1f9d55' },
  { to: [254, 190], c: '#1f9d55' },
  { to: [263, 240], c: '#1f9d55' },
];

export function PhoenixTail() {
  return (
    <g>
      {plumeGeometry.map((p, i) => (
        <g key={i} fill={p.c} stroke={p.c}>
          <path
            d={`M${p.samples.map((s) => fmt([s.x, s.y])).join(' L')}`}
            fill="none"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {p.samples.slice(1).map((s, k) =>
            [1, -1].map((side) => {
              const tip = offset(s, side * 30);
              const lead: Pt = [tip[0] - s.ny * 34, tip[1] + s.nx * 34];
              return (
                <path
                  key={`${k}${side}`}
                  d={`M${fmt([s.x, s.y])} Q${fmt([tip[0], tip[1]])} ${fmt(lead)} Q${fmt([(s.x + lead[0]) / 2, (s.y + lead[1]) / 2])} ${fmt([s.x, s.y])} Z`}
                  strokeWidth="1"
                />
              );
            }),
          )}
        </g>
      ))}
      {EYES.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${-10 + i * 6})`}>
          <ellipse rx="33" ry="42" fill="#f4b323" stroke={EDGE} strokeWidth="3" />
          <ellipse rx="25" ry="33" fill="#12867f" />
          <ellipse cy="4" rx="16" ry="22" fill="#14336b" />
          <circle cy="8" r="8" fill="#e8344a" />
          <circle cx="-5" cy="-4" r="4" fill="#fff" />
        </g>
      ))}
    </g>
  );
}

export function PhoenixWing() {
  const root: Pt = [262, 440];
  const outer: Pt[] = [[325, 45], [405, 88], [470, 115], [522, 172], [555, 245], [574, 325], [568, 405], [530, 472]];
  const mid: Pt[] = [[300, 140], [370, 170], [430, 215], [468, 285], [478, 360], [460, 430]];
  const teal: Pt[] = [[300, 250], [362, 300], [398, 360], [410, 430], [386, 492]];
  return (
    <g>
      {outer.map((to, i) => (
        <Feather key={i} from={root} to={to} w={38} fill="url(#phxOuter)" />
      ))}
      {mid.map((to, i) => (
        <Feather key={i} from={root} to={to} w={36} fill="url(#phxMid)" />
      ))}
      {teal.map((to, i) => (
        <Feather key={i} from={root} to={to} w={28} fill="url(#phxTeal)" />
      ))}
      <path d="M255 440 C310 395 380 400 448 385" fill="none" stroke={EDGE} strokeWidth="26" strokeLinecap="round" />
      <path d="M255 440 C310 395 380 400 448 385" fill="none" stroke="#ffd23c" strokeWidth="20" strokeLinecap="round" />
    </g>
  );
}

export function PhoenixBody() {
  return (
    <g stroke={EDGE} strokeWidth="4" strokeLinejoin="round">
      {/* Lower fan of tail-base feathers */}
      {([[322, 690], [368, 668], [410, 645], [445, 605]] as Pt[]).map((to, i) => (
        <Feather key={i} from={[318 + i * 14, 505]} to={to} w={32} fill="url(#phxOuter)" />
      ))}
      {/* Feet */}
      <g fill="none" stroke="#f2a51c" strokeWidth="9" strokeLinecap="round">
        <path d="M225 535 L212 585 L192 600 M212 585 L218 608 M272 545 L262 590 L246 610 M262 590 L278 605" />
      </g>
      {/* Neck with scale rows */}
      <path d="M118 285 C160 275 180 300 178 335 C180 380 215 410 255 430 L190 470 C150 420 148 390 152 360 C155 330 145 310 118 285 Z" fill="url(#phxMid)" />
      <path d="M140 305 q18 14 34 2 M150 335 q18 14 34 2 M156 368 q20 16 40 0 M166 398 q22 18 46 0 M180 428 q22 18 48 0" fill="none" stroke="#ffe08a" strokeWidth="5" strokeLinecap="round" />
      {/* Round breast */}
      <ellipse cx="262" cy="478" rx="100" ry="68" transform="rotate(14 262 478)" fill="url(#phxMid)" />
      <path d="M195 470 q17 18 34 0 t34 0 t34 0 M208 497 q17 18 34 0 t34 0 t34 0 M235 522 q17 16 34 0 t34 0" fill="none" stroke="#c96a12" strokeWidth="5" strokeLinecap="round" />

      {/* Crest */}
      {CREST.map(({ to, c }, i) => (
        <g key={i}>
          <path d={`M135 228 Q${(135 + to[0]) / 2 - 8} ${(228 + to[1]) / 2 - 14} ${to[0]} ${to[1]}`} fill="none" stroke={i < 2 ? '#d8262c' : '#f2a51c'} strokeWidth="8" strokeLinecap="round" />
          <circle cx={to[0]} cy={to[1]} r="14" fill={c} stroke="#f4c02a" strokeWidth="7" />
        </g>
      ))}
      {/* Head, beak, wattle */}
      <ellipse cx="138" cy="262" rx="43" ry="38" fill="#ffc62e" />
      <path d="M108 232 C80 215 55 225 40 245 C55 243 62 250 58 258 C75 250 92 252 106 258 Z" fill="#ffcf3f" />
      <path d="M62 262 C80 262 95 262 106 262 C95 278 72 276 62 262 Z" fill="#f29a16" />
      <path d="M98 280 C112 285 108 305 90 312 C88 298 90 288 98 280 Z" fill="#d8262c" stroke="none" />
      <path d="M140 278 q20 6 34 -6" fill="none" stroke="#d8262c" strokeWidth="6" strokeLinecap="round" />
      <circle cx="130" cy="252" r="17" fill="#fff" />
      <circle cx="127" cy="253" r="9" fill="#14100e" stroke="none" />
      <circle cx="130" cy="249" r="3.5" fill="#fff" stroke="none" />
    </g>
  );
}

export function PhoenixDefs() {
  return (
    <>
      <linearGradient id="phxOuter" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#ffb21f" />
        <stop offset="55%" stopColor="#f8761b" />
        <stop offset="100%" stopColor="#d9262a" />
      </linearGradient>
      <linearGradient id="phxMid" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffd83d" />
        <stop offset="100%" stopColor="#f68c1f" />
      </linearGradient>
      <linearGradient id="phxTeal" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#5fe0c8" />
        <stop offset="100%" stopColor="#0f7f86" />
      </linearGradient>
    </>
  );
}
