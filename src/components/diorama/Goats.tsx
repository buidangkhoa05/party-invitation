// Both goats are traced from the reference crops so the silhouettes match the design.
const LINE = '#c08a34';

function Swirl({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M-48 14 C-50 -34 20 -52 40 -14 C52 14 30 38 6 32 C-18 26 -18 -4 4 -8 C16 -10 22 2 14 10"
      fill="none"
      stroke="#e0ab3c"
      strokeWidth="11"
      strokeLinecap="round"
    />
  );
}

function Hoof({ x, y }: { x: number; y: number }) {
  return (
    <g fill="#6d3a12" stroke="#e0ab3c" strokeWidth="6" strokeLinejoin="round">
      <path d={`M${x} ${y} H${x + 92} L${x + 98} ${y + 64} H${x + 62} L${x + 48} ${y + 28} L${x + 34} ${y + 64} H${x - 6} Z`} />
    </g>
  );
}

function Face({ eyeClass }: { eyeClass: string }) {
  return (
    <>
      {/* Ears */}
      <path d="M690 455 C640 395 530 420 465 532 C530 555 640 535 690 500 Z" fill="#fff7e6" />
      <path d="M672 458 C630 430 560 450 505 515 C580 520 635 500 672 458 Z" fill="#f79cab" stroke="none" />
      <path d="M1010 420 C1070 370 1150 400 1210 480 C1140 505 1060 495 1015 470 Z" fill="#fff7e6" />
      <path d="M1032 432 C1085 405 1135 425 1175 472 C1110 478 1060 465 1032 432 Z" fill="#f79cab" stroke="none" />
      {/* Head */}
      <path d="M668 505 C665 390 735 320 850 318 C965 318 1040 385 1045 505 C1050 610 985 680 860 682 C740 682 672 610 668 505 Z" fill="#fffaf0" />
      {/* Forelock */}
      <path d="M785 322 C775 285 800 262 832 272 C842 245 880 248 886 270 C912 250 940 270 930 318 C885 330 830 332 785 322 Z" fill="#fffefa" />
      <path d="M752 408 Q795 366 846 392 M916 392 Q962 366 1002 408" fill="none" stroke="#9a5f1c" strokeWidth="12" strokeLinecap="round" />
      <g className={eyeClass}>
        <ellipse cx="795" cy="458" rx="41" ry="50" fill="#1c0d06" stroke="none" />
        <ellipse cx="958" cy="458" rx="35" ry="45" fill="#1c0d06" stroke="none" />
        <g fill="#fff" stroke="none">
          <circle cx="808" cy="440" r="16" />
          <circle cx="783" cy="482" r="7" />
          <circle cx="970" cy="440" r="14" />
          <circle cx="947" cy="480" r="6" />
        </g>
      </g>
      <g fill="#ff9db0" stroke="none" opacity="0.85">
        <ellipse cx="750" cy="542" rx="40" ry="26" />
        <ellipse cx="1012" cy="540" rx="28" ry="24" />
      </g>
      {/* Muzzle */}
      <ellipse cx="906" cy="590" rx="134" ry="83" fill="#fffdf6" />
      <path d="M884 556 C895 540 925 540 936 556 C928 575 918 584 908 586 C898 584 890 575 884 556 Z" fill="#8a3c2c" stroke="none" />
      <path d="M909 585 L909 618 M854 615 C872 645 900 645 909 618 C918 645 952 645 972 614" fill="none" stroke="#8a2f24" strokeWidth="11" strokeLinecap="round" />
    </>
  );
}

function Collar({ ringClass }: { ringClass: string }) {
  return (
    <>
      <path d="M628 682 C700 750 820 745 895 700 L905 770 C820 815 720 810 640 750 Z" fill="#d9141f" />
      <path d="M668 750 L590 930 L640 918 L668 968 L735 790 Z" fill="#d9141f" />
      <g className={ringClass}>
        <circle cx="795" cy="835" r="66" fill="#f5c748" stroke="#8a5a12" strokeWidth="9" />
        <ellipse cx="772" cy="806" rx="24" ry="14" fill="#fff2bf" stroke="none" />
        <path d="M732 828 H858" stroke="#8a5a12" strokeWidth="9" />
        <circle cx="795" cy="860" r="14" fill="#5a3306" stroke="none" />
        <path d="M795 868 V894" stroke="#5a3306" strokeWidth="9" strokeLinecap="round" />
      </g>
    </>
  );
}

/** Twin curled ram horns, traced from the reference at 6x. */
function RamHorns() {
  return (
    <g transform="translate(420 0) scale(0.5)" stroke="#4f2705" strokeLinejoin="round" strokeLinecap="round">
      {/* Far horn peeking out behind, with its own inner curl */}
      <path d="M560 160 C640 135 720 190 790 250 C865 320 905 420 920 530 L740 600 L600 300 Z" fill="#b5761c" strokeWidth="10" />
      <path d="M340 290 C370 200 520 200 560 320 C600 450 530 535 450 527 C385 520 345 480 335 430 Z" fill="#a96d1a" strokeWidth="10" />
      <path d="M470 290 C430 310 425 370 455 390 C470 400 480 385 480 380 C490 360 520 355 525 350 C515 320 495 295 470 290 Z" fill="#ffe7a0" strokeWidth="9" />

      {/* Near horn: broad band winding into a tight spiral */}
      <path
        d="M540 678 C552 560 560 470 532 368 C505 270 440 205 350 196 C270 190 205 250 208 318 C212 355 250 372 290 350 C262 345 260 310 292 298 C335 282 395 310 394 375 C392 450 335 498 265 496 C160 492 88 405 86 300 C86 170 210 72 365 74 C500 76 605 150 678 265 C740 370 772 500 778 645 Z"
        fill="url(#goatHorn)"
        strokeWidth="24"
      />
      {/* Cream heart of the spiral */}
      <path d="M232 300 C232 255 280 222 335 230 C325 265 318 285 292 296 C270 302 262 318 264 335 C245 332 234 318 232 300 Z" fill="#ffe7a0" stroke="none" />
      {/* Inner ridge following the curve */}
      <path d="M335 196 C450 188 545 275 580 375 C615 470 620 560 612 660" fill="none" strokeWidth="14" />
      {/* Growth rings */}
      <path d="M104 258 L226 292 M224 128 L298 238 M392 82 L382 208 M570 140 L490 268 M690 277 L546 355 M730 432 L558 472" fill="none" stroke="#ffe49a" strokeWidth="21" />
    </g>
  );
}

interface BodyProps {
  ringClass: string;
  headClass: string;
  eyeClass: string;
}

/** Mother goat: design = (640, 350) + p / 3 */
export function MotherGoat({ ringClass, headClass, eyeClass }: BodyProps) {
  return (
    <g transform="translate(640 350) scale(0.33333)" stroke={LINE} strokeWidth="8" strokeLinejoin="round">
      <ellipse cx="540" cy="1180" rx="420" ry="40" fill="#06362c" opacity="0.4" stroke="none" />
      {/* Far legs */}
      <path d="M300 960 H405 L398 1125 H312 Z M690 960 H790 L780 1120 H700 Z" fill="#ecd6ab" />
      <Hoof x={256} y={1115} />
      <Hoof x={694} y={1115} />
      {/* Tail */}
      <path d="M215 760 C120 740 45 660 65 575 C150 600 215 650 260 700 Z" fill="#fffaf0" />
      {/* Fluffy body */}
      <path d="M150 790 C150 720 195 665 265 665 C290 620 380 605 430 640 C500 590 650 590 700 650 C780 670 810 760 790 830 C830 910 760 1010 670 995 C610 1045 500 1035 450 995 C380 1040 270 1020 235 955 C160 950 115 860 150 790 Z" fill="url(#goatFleece)" />
      {/* Near legs */}
      <path d="M212 850 H305 V1125 H218 Z" fill="#fff7e8" />
      <path d="M590 850 H695 L682 1120 H598 Z" fill="#fff7e8" />
      <path d="M218 856 V1000 M299 856 V990" stroke="#fff7e8" strokeWidth="6" />
      <Hoof x={215} y={1115} />
      <Hoof x={590} y={1115} />
      <Swirl x={545} y={718} />
      <Swirl x={298} y={775} />
      <Swirl x={455} y={880} />
      <Swirl x={318} y={930} s={0.7} />
      {/* Neck */}
      <path d="M690 560 C670 650 625 690 600 760 C610 900 700 900 790 880 C860 860 880 760 875 660 Z" fill="#fffaf0" />

      <g className={headClass}>
        <RamHorns />
        {/* Little curl behind the right ear, and beard */}
        <path d="M1035 500 C1100 480 1160 520 1140 565 C1120 605 1060 590 1035 575 Z" fill="#ffeab6" />
        <Swirl x={1090} y={535} s={0.6} />
        <path d="M850 660 L965 660 L958 770 L928 752 L890 835 L868 760 Z" fill="#fffefa" />
        <Face eyeClass={eyeClass} />
      </g>
      <Collar ringClass={ringClass} />
    </g>
  );
}

/** Kid goat: same construction, placed bottom-left of its mother. */
export function KidGoat({ eyeClass }: { eyeClass: string }) {
  return (
    <g transform="translate(540 620) scale(0.25)" stroke={LINE} strokeWidth="8" strokeLinejoin="round">
      <ellipse cx="470" cy="742" rx="290" ry="30" fill="#06362c" opacity="0.4" stroke="none" />
      <path d="M340 560 H405 V690 H340 Z M555 570 H610 L606 720 H562 Z" fill="#ecd6ab" />
      <path d="M215 455 C160 440 120 405 130 362 C180 370 215 395 240 420 Z" fill="#fffaf0" />
      <path d="M185 500 C185 430 240 385 305 395 C340 340 450 335 500 372 C565 385 590 440 575 500 C600 570 540 640 470 615 C420 660 330 650 300 605 C220 620 165 560 185 500 Z" fill="url(#goatFleece)" />
      <path d="M235 520 H300 V722 H240 Z M490 520 H552 L546 722 H496 Z" fill="#fff7e8" />
      <path d="M236 690 h64 v30 h-62 Z M494 690 h54 v40 h-50 Z M556 692 h50 v32 h-46 Z" fill="#6d3a12" />
      <g transform="translate(286 454) scale(0.6)" strokeWidth="11">
        <Swirl x={0} y={0} />
      </g>
      <g transform="translate(400 545) scale(0.6)">
        <Swirl x={0} y={0} />
      </g>
      <g transform="translate(462 420) scale(0.6)">
        <Swirl x={0} y={0} />
      </g>
      {/* Neck */}
      <path d="M545 300 C540 380 505 410 505 470 C515 560 600 570 660 545 C700 510 690 420 680 350 Z" fill="#fffaf0" />
      {/* Head reuses the mother's face, scaled around the neck */}
      <g transform="translate(123 -30) scale(0.63)" strokeWidth="14">
        <path d="M790 310 C745 270 735 215 760 175 C790 195 815 235 830 290 Z M905 290 C920 235 950 205 990 190 C1000 240 975 285 935 320 Z" fill="#a86a1c" stroke="#4d2a06" />
        <path d="M850 660 L965 660 L950 790 L915 755 L885 815 Z" fill="#fffefa" />
        <Face eyeClass={eyeClass} />
      </g>
      <g transform="translate(124 -21) scale(0.63)" strokeWidth="14">
        <Collar ringClass="" />
      </g>
    </g>
  );
}

export function GoatDefs() {
  return (
    <>
      <linearGradient id="goatFleece" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fffdf7" />
        <stop offset="100%" stopColor="#f8e8c4" />
      </linearGradient>
      <linearGradient id="goatHorn" x1="0" y1="0" x2="0.25" y2="1">
        <stop offset="0%" stopColor="#eea52a" />
        <stop offset="50%" stopColor="#c37c14" />
        <stop offset="100%" stopColor="#8f4f06" />
      </linearGradient>
    </>
  );
}
