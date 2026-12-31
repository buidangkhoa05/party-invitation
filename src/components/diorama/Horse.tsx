// The black fire horse that sees out the Year of the Horse, drawn in the same style as the goats.
const GOLD = '#e3ad45';
const BODY = '#24202c';
const SHADE = '#3a3447';

/** A thick outlined limb with a golden flame hoof. */
function Leg({ d, hoof, angle = 0, far = false }: { d: string; hoof: [number, number]; angle?: number; far?: boolean }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={GOLD} strokeWidth="38" />
      <path d={d} stroke={far ? SHADE : BODY} strokeWidth="30" />
      <g transform={`translate(${hoof[0]} ${hoof[1]}) rotate(${angle})`}>
        <path className="hm-flame" d="M-22 16 q4 26 14 8 q6 28 14 2 q10 20 18 -10 Z" fill="url(#hmFire)" />
        <path d="M-19 -8 H19 L24 18 H-24 Z" fill="#f0bc42" stroke="#7a4a08" strokeWidth="3" />
      </g>
    </g>
  );
}

function Flame({ d, origin }: { d: string; origin: string }) {
  return (
    <path
      className="hm-flame"
      style={{ transformOrigin: origin }}
      d={d}
      fill="url(#hmFire)"
      stroke={GOLD}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  );
}

/** Head facing right, drawn around its own centre. */
function Head({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} strokeLinejoin="round">
      <Flame origin="-30px 0px" d="M-30 -52 C-70 -96 -122 -70 -156 -104 C-140 -54 -112 -48 -140 -8 C-108 -20 -102 8 -132 44 C-90 28 -74 44 -80 86 C-42 56 -30 0 -30 -52 Z" />
      <path d="M-38 -48 L-32 -112 L2 -62 Z M14 -64 L46 -114 L54 -52 Z" fill={BODY} stroke={GOLD} strokeWidth="5" />
      <path d="M-31 -62 L-28 -93 L-11 -66 Z M26 -66 L41 -94 L44 -62 Z" fill="#ff8f9f" />
      <ellipse cx="4" cy="0" rx="66" ry="68" fill={BODY} stroke={GOLD} strokeWidth="5" />
      <ellipse cx="56" cy="34" rx="54" ry="40" fill="#5a5264" stroke={GOLD} strokeWidth="5" />
      <ellipse cx="84" cy="24" rx="6" ry="9" fill="#14101a" />
      <path d="M38 50 Q60 68 86 48" fill="none" stroke="#ffd9c8" strokeWidth="5" strokeLinecap="round" />
      <g className="anim-eye">
        <ellipse cx="-8" cy="-10" rx="20" ry="24" fill="#fff" />
        <ellipse cx="38" cy="-14" rx="16" ry="21" fill="#fff" />
        <circle cx="-3" cy="-8" r="14" fill="#140c08" />
        <circle cx="41" cy="-12" r="12" fill="#140c08" />
        <circle cx="3" cy="-15" r="5.5" fill="#fff" />
        <circle cx="45" cy="-18" r="4.5" fill="#fff" />
        <circle cx="-8" cy="-1" r="2.5" fill="#fff" />
      </g>
      <path d="M-28 -38 Q-10 -48 8 -40 M24 -42 Q40 -50 54 -38" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="-26" cy="27" rx="15" ry="9" fill="#ff7f9c" opacity="0.75" />
      <Flame origin="8px -64px" d="M-22 -64 C-18 -102 26 -110 20 -76 C40 -102 68 -78 38 -58 C22 -50 0 -56 -22 -64 Z" />
    </g>
  );
}

function Collar({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d="M-56 -10 Q0 30 54 -14 L60 12 Q0 56 -58 18 Z" fill="#d9141f" stroke={GOLD} strokeWidth="4" />
      <circle cx="4" cy="40" r="20" fill="#f5c748" stroke="#8a5a12" strokeWidth="4" />
      <path d="M-12 38 H20" stroke="#8a5a12" strokeWidth="4" />
      <circle cx="4" cy="48" r="4" fill="#5a3306" />
    </g>
  );
}

function Swirl({ x, y }: { x: number; y: number }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M-24 6 C-24 -18 8 -26 20 -6 C24 8 8 20 -2 13 C-11 6 -6 -7 5 -4"
      fill="none"
      stroke={GOLD}
      strokeWidth="5"
      strokeLinecap="round"
    />
  );
}

/** Rearing pose: the goodbye. Ground is at y = 440. */
export function RearingHorse() {
  return (
    <g>
      <Flame origin="200px 290px" d="M190 280 C120 250 76 292 30 244 C46 312 80 312 40 362 C100 346 108 378 78 424 C152 398 200 352 214 306 Z" />
      <Leg d="M250 318 L288 372 L250 420" hoof={[250, 424]} far />
      <g className="hm-paw hm-paw-far">
        <Leg d="M318 228 L398 232 L408 290" hoof={[410, 296]} angle={-14} far />
      </g>
      {/* body and neck as one silhouette, so there is no seam */}
      <path
        d="M178 330 C150 280 170 220 240 196 C262 188 270 150 300 130 L366 160 C350 190 356 220 344 250 C340 300 300 340 240 352 C212 358 190 348 178 330 Z"
        fill={BODY}
        stroke={GOLD}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <Swirl x={224} y={292} />
      <Swirl x={284} y={242} />
      <Leg d="M208 318 L226 378 L188 420" hoof={[188, 424]} />
      <Head x={340} y={122} angle={-14} />
      <Collar x={312} y={196} angle={-14} />
      <g className="hm-paw">
        <Leg d="M322 262 L406 208 L452 244" hoof={[457, 250]} angle={-40} />
      </g>
    </g>
  );
}

/** Flying gallop: legs swing around the shoulder and hip. */
export function GallopingHorse() {
  return (
    <g className="hm-bound">
      <Flame origin="180px 250px" d="M172 224 C110 176 66 220 2 172 C34 240 62 238 14 292 C72 268 94 300 72 342 C134 304 174 272 198 250 Z" />
      <g className="hm-leg hm-leg-back" style={{ transformOrigin: '235px 265px' }}>
        <Leg d="M235 265 L165 318 L88 322" hoof={[80, 322]} angle={88} far />
      </g>
      <g className="hm-leg hm-leg-front" style={{ transformOrigin: '370px 255px' }}>
        <Leg d="M370 255 L436 322 L508 304" hoof={[514, 302]} angle={-100} far />
      </g>
      <path
        d="M148 252 C152 196 230 170 322 192 C344 176 364 140 398 112 L466 152 C444 180 440 214 424 250 C412 300 350 320 270 316 C196 318 144 296 148 252 Z"
        fill={BODY}
        stroke={GOLD}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <Swirl x={228} y={244} />
      <Swirl x={322} y={262} />
      <g className="hm-leg hm-leg-back hm-leg-near" style={{ transformOrigin: '212px 270px' }}>
        <Leg d="M212 270 L168 344 L96 372" hoof={[89, 374]} angle={68} />
      </g>
      <g className="hm-leg hm-leg-front hm-leg-near" style={{ transformOrigin: '366px 265px' }}>
        <Leg d="M366 265 L462 274 L494 342" hoof={[497, 349]} angle={-22} />
      </g>
      <Head x={448} y={130} angle={8} />
      <Collar x={402} y={206} angle={-30} />
    </g>
  );
}

export function HorseDefs() {
  return (
    <linearGradient id="hmFire" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#ffd83c" />
      <stop offset="45%" stopColor="#ff6a1f" />
      <stop offset="100%" stopColor="#c9141f" />
    </linearGradient>
  );
}
