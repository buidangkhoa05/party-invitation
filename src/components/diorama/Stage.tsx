// Background theater rings and night landscape, in design-image pixels.
export function StageRings() {
  return (
    <g fill="none">
      <ellipse cx="790" cy="590" rx="388" ry="400" fill="#c4121f" stroke="#f4b23c" strokeWidth="3" />
      <ellipse cx="770" cy="560" rx="405" ry="392" stroke="#f4b23c" strokeWidth="2" opacity="0.8" />
      <ellipse cx="788" cy="582" rx="370" ry="380" fill="#e4271c" stroke="#8a0e18" strokeWidth="6" />
      <ellipse cx="776" cy="576" rx="358" ry="366" fill="#c9540c" stroke="#f9c646" strokeWidth="3" />
      <ellipse cx="772" cy="568" rx="354" ry="352" fill="url(#ringOrange)" stroke="#ffd45a" strokeWidth="3" />
      <ellipse cx="766" cy="574" rx="328" ry="326" fill="url(#ringTeal)" stroke="#f9c646" strokeWidth="3" />
      <circle cx="768" cy="580" r="297" fill="#14246a" stroke="#f9c646" strokeWidth="5" />
    </g>
  );
}

/** Traced from the reference at 1.6x: design = (430, 270) + p * 0.625 */
export function NightScene() {
  const toScene = 'translate(430 270) scale(0.625)';
  const mountain = (d: string, snow?: string) => (
    <>
      <path d={d} fill="url(#mtnBlue)" stroke="#d9a63c" strokeWidth="4" />
      {snow && <path d={snow} fill="#fff4d8" stroke="#d9a63c" strokeWidth="3" />}
    </>
  );
  return (
    <g transform={toScene} strokeLinejoin="round">
      <rect x="0" y="0" width="1100" height="1000" fill="url(#skyNight)" />
      <g className="anim-moon-rays">
        {Array.from({ length: 24 }).map((_, i) => (
          <path key={i} d="M0 0 L-34 -560 L34 -560 Z" transform={`translate(572 320) rotate(${i * 15})`} fill="#cfe0ff" opacity="0.09" />
        ))}
      </g>
      <circle cx="572" cy="318" r="230" fill="url(#moonHalo)" />
      <circle cx="572" cy="318" r="138" fill="url(#moonFace)" />
      <g fill="#fff">
        {[[345, 97], [368, 245], [262, 270], [542, 62], [790, 118], [860, 208], [872, 222], [200, 212], [430, 150], [315, 340], [600, 90], [845, 140]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" />
        ))}
      </g>
      {[[185, 297, 0.2], [468, 222, 1.1], [345, 97, 0.7], [943, 322, 1.8]].map(([x, y, d]) => (
        <path key={x} className="anim-twinkle" style={{ animationDelay: `${d}s` }} d={`M${x} ${y - 20} L${x + 5} ${y - 5} L${x + 20} ${y} L${x + 5} ${y + 5} L${x} ${y + 20} L${x - 5} ${y + 5} L${x - 20} ${y} L${x - 5} ${y - 5} Z`} fill="#fff1b8" />
      ))}

      {mountain('M20 620 L245 305 L450 640 Z', 'M245 305 L203 364 L232 358 L250 378 L268 356 L292 372 Z')}
      {mountain('M330 600 L520 335 L720 640 Z', 'M520 335 L484 386 L508 378 L525 397 L540 378 L558 390 Z')}
      {mountain('M690 560 L860 252 L1080 640 Z', 'M860 252 L826 312 L850 300 L866 322 L882 300 L900 318 Z')}
      <path d="M245 320 L215 480 M520 350 L488 480 M862 270 L900 470" fill="none" stroke="#d9a63c" strokeWidth="2.5" />

      {/* Teal foothills */}
      <path d="M0 720 L185 540 C240 585 330 645 430 700 L440 900 L0 900 Z" fill="url(#hillTeal)" stroke="#d9a63c" strokeWidth="4" />
      <path d="M640 740 C740 660 830 560 930 520 C990 560 1040 640 1100 700 L1100 900 L640 900 Z" fill="url(#hillTeal)" stroke="#d9a63c" strokeWidth="4" />
      <path d="M190 575 C160 650 130 690 100 720 M935 550 C900 620 860 660 815 690" fill="none" stroke="#d9a63c" strokeWidth="3" />
      {/* Meadow */}
      <path d="M0 790 C200 700 420 735 560 715 C720 700 900 800 1100 770 L1100 1000 L0 1000 Z" fill="url(#meadow)" stroke="#d9a63c" strokeWidth="4" />
      <path d="M335 825 C380 870 340 920 350 960 M720 780 C760 840 700 880 720 940" fill="none" stroke="#d9a63c" strokeWidth="2.5" />

      {/* Pine trees */}
      {[[878, 812, 1], [935, 815, 0.66]].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="#0f6f58" stroke="#e0ab3c" strokeWidth="4">
          <path d="M0 -128 L34 -80 L18 -80 L46 -42 L28 -42 L60 4 L8 4 L8 24 L-8 24 L-8 4 L-60 4 L-28 -42 L-46 -42 L-18 -80 L-34 -80 Z" />
        </g>
      ))}

      {/* Cream folk cloud */}
      <g className="anim-cloud-a">
        <path d="M150 518 C128 500 140 470 172 478 C168 442 215 436 228 460 C245 438 285 448 282 478 C310 470 320 500 298 510 C330 520 360 505 385 520 C340 530 300 522 260 527 C220 535 170 535 150 518 Z" fill="url(#cloudCream)" stroke="#d9a63c" strokeWidth="4" />
        <path d="M172 505 C165 480 200 475 204 495 C206 508 190 512 188 500 M225 498 C222 470 262 470 262 494 C262 508 245 508 246 496" fill="none" stroke="#d9a63c" strokeWidth="5" strokeLinecap="round" />
      </g>
    </g>
  );
}

/** White-rimmed folk clouds that float over the rings. */
export function FolkCloud({ x, y, fill, s = 1, className }: { x: number; y: number; fill: string; s?: number; className: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className={className}>
        <path d="M-32 8 C-42 -4 -30 -18 -17 -13 C-14 -30 18 -30 20 -10 C34 -14 36 4 26 8 C34 10 42 10 46 14 C30 22 -20 22 -32 8 Z" fill={fill} stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
        <path d="M4 8 C-14 12 -18 -12 0 -12 C14 -12 14 6 2 4 C-4 2 -2 -5 3 -3" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
      </g>
    </g>
  );
}

export function Lantern() {
  return (
    <g className="anim-lantern" strokeLinejoin="round">
      <line x1="606" y1="325" x2="606" y2="355" stroke="#f4c02a" strokeWidth="4" />
      <rect x="592" y="352" width="28" height="9" rx="3" fill="#f4c02a" />
      <ellipse cx="606" cy="385" rx="27" ry="27" fill="#d9231f" stroke="#f4c02a" strokeWidth="3" />
      <path d="M606 359 V411 M596 361 C584 372 584 398 596 409 M616 361 C628 372 628 398 616 409" fill="none" stroke="#f4a52a" strokeWidth="2.5" />
      <rect x="592" y="410" width="28" height="9" rx="3" fill="#f4c02a" />
      <path d="M598 419 V452 M606 419 V458 M614 419 V452" stroke="#f4c02a" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

function Blossom({ x, y, c, s = 1 }: { x: number; y: number; c: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse key={deg} cy="-11" rx="9" ry="11" transform={`rotate(${deg})`} fill={c} stroke="#e8a63a" strokeWidth="1.6" />
      ))}
      <circle r="5.5" fill="#ffc21f" />
    </g>
  );
}

function Lotus({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#e0ab3c" strokeWidth="2">
      {[-66, -34, 0, 34, 66].map((deg) => (
        <path key={deg} transform={`rotate(${deg})`} d="M0 0 C-20 -18 -18 -44 0 -58 C18 -44 20 -18 0 0 Z" fill="url(#lotusPink)" />
      ))}
      <path d="M-34 12 C-34 -22 34 -22 34 12 Z" fill="#fff0c4" />
      <path d="M-54 14 C-50 -4 -28 -6 -18 10 M54 14 C50 -4 28 -6 18 10" fill="#ffe3a0" />
    </g>
  );
}

export function Meadow() {
  return (
    <g>
      <g stroke="#e0ab3c" strokeWidth="2" fill="#f49a3c">
        <path d="M720 868 C718 848 742 840 756 852 C766 830 808 836 806 868 Z" />
        <path d="M896 858 C896 838 918 834 928 846 C940 832 962 844 956 858 Z" />
      </g>
      <Lotus x={612} y={838} s={1.05} />
      <Lotus x={943} y={838} s={0.82} />
      <Blossom x={668} y={797} c="#ff8fbd" s={1.05} />
      <Blossom x={699} y={828} c="#ffd42a" s={0.85} />
      <Blossom x={793} y={836} c="#ff8fbd" />
      <Blossom x={877} y={808} c="#ff8fbd" s={0.9} />
      <Blossom x={908} y={777} c="#ffd42a" s={0.75} />
    </g>
  );
}

export function StageDefs() {
  const grad = (id: string, stops: string[]) => (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      {stops.map((c, i) => (
        <stop key={i} offset={i / (stops.length - 1)} stopColor={c} />
      ))}
    </linearGradient>
  );
  return (
    <>
      <clipPath id="stageCircleClip">
        <circle cx="768" cy="580" r="294" />
      </clipPath>
      {grad('ringOrange', ['#ffe27a', '#ffb52a', '#ee8612', '#d9600c'])}
      {grad('ringTeal', ['#d9f5d8', '#8fe0cc', '#27aaa8', '#0f6f88'])}
      {grad('skyNight', ['#0f1f63', '#223a8c', '#4a63b0'])}
      {grad('mtnBlue', ['#6f8edb', '#4059aa', '#2c3f88'])}
      {grad('hillTeal', ['#31b3a4', '#17827c', '#0f5f68'])}
      {grad('meadow', ['#17906e', '#0f6a55', '#0c5048'])}
      {grad('cloudCream', ['#fff6d0', '#ffd98a'])}
      {grad('lotusPink', ['#ff6fa5', '#ffb3cd', '#ffe1ea'])}
      <radialGradient id="moonFace" cx="40%" cy="30%" r="75%">
        <stop offset="0%" stopColor="#fff6b8" />
        <stop offset="55%" stopColor="#ffd13c" />
        <stop offset="100%" stopColor="#f59a16" />
      </radialGradient>
      <radialGradient id="moonHalo">
        <stop offset="45%" stopColor="#ffe68a" stopOpacity="0.75" />
        <stop offset="100%" stopColor="#ffe68a" stopOpacity="0" />
      </radialGradient>
    </>
  );
}
