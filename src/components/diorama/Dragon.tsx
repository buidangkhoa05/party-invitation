import { band, fmt, offset, Pt, sampleSpine } from './geometry';

const INK = '#8a1220';

// Coordinates are in design-image pixels (public/assets/aistudio reference).
const SPINE: Pt[] = [
  [590, 262], [530, 250], [470, 270], [424, 318], [402, 390], [399, 470], [394, 545],
  [404, 602], [442, 642], [464, 690], [452, 735], [420, 785], [404, 835], [420, 885],
  [460, 928], [508, 964], [560, 1006],
];

const width = (t: number) => (t < 0.45 ? 56 - t * 12 : 50.6 - (t - 0.45) * 72);

const body = sampleSpine(SPINE, 6);
const scaleRows = sampleSpine(SPINE, 9.5);
const fins = sampleSpine(SPINE, 25);
const bellyTicks = sampleSpine(SPINE, 10);

const bodyPath = band(body, (t) => -width(t) / 2, (t) => width(t) / 2);
// The spine runs head-to-tail downward, so the positive normal faces the inner (right) side.
const bellyPath = band(body, (t) => width(t) * 0.24, (t) => width(t) / 2);

/** Four curved black-and-gold talons fanning from a paw. */
function Claw({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {[-62, -20, 22, 64].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path d="M-8 -5 C-10 -22 -4 -34 8 -38 C10 -28 10 -16 8 -5 Z" fill="#ffc41f" stroke={INK} strokeWidth="2.4" />
          <path d="M-5 -26 C-2 -38 8 -46 20 -45 C11 -40 9 -34 9 -28 Z" fill="#1d1208" stroke={INK} strokeWidth="2" />
        </g>
      ))}
      <circle r="13" fill="#ffc41f" stroke={INK} strokeWidth="2.4" />
    </g>
  );
}

function Leg({ d }: { d: string }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth="31" />
      <path d={d} stroke="#ff9fbd" strokeWidth="26" />
      <path d={d} stroke="#ffc41f" strokeWidth="17" transform="translate(-2 -4)" />
      <path d={d} stroke="#ee8a12" strokeWidth="6" strokeDasharray="2 12" transform="translate(-2 -4)" />
    </g>
  );
}

/** Golden flame tassels trailing from the elbows and jaw. */
function Tassels({ paths }: { paths: string[] }) {
  return (
    <g fill="none" strokeLinecap="round">
      {paths.map((d) => (
        <g key={d}>
          <path d={d} stroke={INK} strokeWidth="11" />
          <path d={d} stroke="#ffc93a" strokeWidth="7" />
        </g>
      ))}
    </g>
  );
}

export function DragonBody() {
  return (
    <g>
      <Tassels
        paths={[
          'M432 262 Q402 232 366 236', 'M428 268 Q400 252 362 258', 'M432 274 Q406 268 374 280',
          'M476 752 Q470 788 498 812', 'M484 750 Q488 782 514 796', 'M468 756 Q456 790 476 824',
          'M448 852 Q454 882 490 884', 'M444 860 Q440 894 478 902',
        ]}
      />
      <Leg d="M436 312 C446 278 424 244 446 208" />
      <Leg d="M448 738 C480 762 506 726 538 716" />
      <Leg d="M412 868 C462 872 440 830 464 806" />

      {/* Jade dorsal fins along the outer edge */}
      {fins.slice(1, -2).map((s, i) => {
        const w = width(s.t);
        const tip = offset(s, -(w / 2 + 8 + w * 0.22));
        const a = offset(fins[i], -width(fins[i].t) * 0.4);
        const b = offset(fins[i + 2], -width(fins[i + 2].t) * 0.4);
        return <path key={i} d={`M${fmt(a)} L${fmt(tip)} L${fmt(b)} Z`} fill="#13896a" stroke="#0a5a48" strokeWidth="1.5" />;
      })}

      <path d={bodyPath} fill="#ffc41f" stroke={INK} strokeWidth="3" strokeLinejoin="round" />

      {/* Orange fish scales */}
      {scaleRows.slice(2, -3).map((s, i) => {
        const w = width(s.t);
        const cell = Math.max(5, w * 0.24);
        const count = w > 34 ? 3 : 2;
        return (
          <g key={i} transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${(s.a - 90).toFixed(1)})`}>
            {Array.from({ length: count }).map((_, k) => {
              const cx = -w * 0.34 + k * cell * 1.15 + (i % 2) * cell * 0.5;
              return (
                <path
                  key={k}
                  d={`M${cx - cell / 2} -2 Q${cx} ${cell * 0.8} ${cx + cell / 2} -2`}
                  fill="none"
                  stroke="#ef8a10"
                  strokeWidth={Math.max(1.8, w * 0.09)}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        );
      })}

      {/* Segmented pink belly on the inner edge */}
      <path d={bellyPath} fill="#ff9fc4" stroke={INK} strokeWidth="1.6" />
      {bellyTicks.slice(1, -1).map((s, i) => {
        const w = width(s.t);
        return (
          <path key={i} d={`M${fmt(offset(s, w / 2))} L${fmt(offset(s, w * 0.24))}`} stroke="#b83a68" strokeWidth="1.4" />
        );
      })}

      {/* Jade tail flame */}
      <g transform="translate(556 1003) rotate(40)" stroke="#0a5a48" strokeWidth="2">
        <path d="M-6 -8 C14 -20 34 -8 52 2 C30 4 24 12 6 14 C10 6 4 2 -6 8 Z" fill="#22a878" />
        <path d="M2 -2 C18 -8 30 -2 44 1" fill="none" stroke="#7fe0b8" />
      </g>

      <Claw x={448} y={204} r={-6} />
      <Claw x={540} y={716} r={58} s={0.95} />
      <Claw x={464} y={804} r={32} s={0.95} />
    </g>
  );
}

/** Traced from the reference at 3x: 1 unit = 1/3 design pixel, origin (340, 90). */
export function DragonHead() {
  const curl = (d: string, w = 22) => (
    <>
      <path d={d} fill="none" stroke={INK} strokeWidth={w + 9} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#ffc93a" strokeWidth={w} strokeLinecap="round" />
    </>
  );
  return (
    <g transform="translate(340 90) scale(0.33333)" stroke={INK} strokeWidth="6" strokeLinejoin="round">
      {/* Antler curl and crest */}
      {curl('M790 330 C720 290 670 250 690 130', 30)}
      {curl('M688 240 C640 140 560 110 560 170 C565 215 625 210 618 172', 26)}
      <path d="M720 300 C700 230 700 190 730 170 L752 190 C745 120 750 90 790 70 L805 105 C820 70 845 55 868 40 C880 80 880 90 878 100 L905 70 C930 120 950 150 950 165 L975 150 C985 230 970 270 940 310 C870 290 790 290 720 300 Z" fill="#279be8" />
      <path d="M868 300 C850 220 855 160 880 125 C882 165 900 180 925 190 L958 200 C962 250 940 290 925 315 Z" fill="#9b63d6" />
      <path d="M760 190 C780 215 790 250 792 280 M815 130 C835 170 845 220 845 275" fill="none" stroke="#d8f2ff" strokeWidth="8" strokeLinecap="round" />

      <g className="anim-dragon-jaw">
        <path d="M715 560 C760 640 860 690 960 665 C1060 650 1120 635 1135 590 L1080 560 L800 500 Z" fill="#ffc41f" />
        <path d="M790 525 C800 620 900 655 1000 645 C1070 640 1115 620 1130 595 C1100 575 1040 570 1000 560 L850 500 Z" fill="#c79cf0" />
        <path d="M825 510 C860 590 960 610 1085 578 L1085 540 L860 470 Z" fill="#a3162e" />
        <path d="M845 530 C890 590 960 570 1000 560 C1040 545 1060 570 1085 572 C990 610 890 600 845 530 Z" fill="#f4566e" />
        <path d="M882 535 L898 505 L918 545 Z M930 560 L945 525 L966 566 Z M995 570 L1008 548 L1025 572 Z M1035 572 L1048 552 L1064 574 Z" fill="#fff" strokeWidth="4" />
        {/* Rainbow cheek arcs */}
        <g fill="none" strokeLinecap="round">
          <path d="M752 535 C715 610 770 668 880 662" stroke="#ffc41f" strokeWidth="34" />
          <path d="M775 545 C750 615 810 650 885 655" stroke="#13797f" strokeWidth="22" />
          <path d="M800 540 C795 600 840 630 920 640" stroke="#b98be8" strokeWidth="24" />
        </g>
      </g>

      {/* Upper head */}
      <path d="M735 440 C720 350 790 300 870 300 C930 300 985 340 1000 370 C1010 310 1040 270 1090 270 C1150 270 1175 330 1165 375 C1185 390 1185 420 1160 440 C1090 465 1000 470 915 465 C890 500 850 510 820 505 C770 500 740 480 735 440 Z" fill="#ffc41f" />
      <path d="M905 468 C990 478 1100 465 1170 418 C1180 455 1140 490 1110 480 C1040 502 950 500 915 500 Z" fill="#c79cf0" />
      <path d="M932 476 L950 512 L968 474 Z M990 476 L1002 500 L1016 474 Z M1038 474 L1052 508 L1066 470 Z M1090 468 L1112 518 L1122 462 Z" fill="#fff" strokeWidth="4" />
      <path d="M945 410 q15 -16 30 0 t30 0 t30 0 t30 0 M965 440 q15 -16 30 0 t30 0 t30 0" fill="none" stroke="#ef8a10" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="1105" cy="328" rx="22" ry="15" transform="rotate(20 1105 328)" fill="#8a1220" />
      <ellipse cx="1108" cy="328" rx="9" ry="6" fill="#ffc41f" stroke="none" />

      {/* Ear fin, forehead bands, big eye */}
      <path d="M760 395 C720 380 680 395 682 420 C684 450 720 455 722 428 C735 445 755 440 770 430 Z" fill="#279be8" />
      <path d="M800 405 C795 320 880 295 975 345" fill="none" stroke="#13896a" strokeWidth="24" />
      <path d="M815 340 C850 290 920 290 960 325" fill="none" stroke="#c4232c" strokeWidth="22" />
      <g className="anim-eye">
        <ellipse cx="885" cy="378" rx="52" ry="50" fill="#fff" strokeWidth="7" />
        <circle cx="893" cy="380" r="23" fill="#14100e" stroke="none" />
        <circle cx="902" cy="370" r="8" fill="#fff" stroke="none" />
      </g>

      {/* Teal flowing mane */}
      <path d="M290 450 C360 420 420 415 480 430 C580 455 660 450 730 455 C750 470 750 500 740 520 C700 545 660 540 640 530 C690 560 710 570 725 570 C690 610 600 590 540 575 C470 570 420 620 330 635 C370 600 385 570 385 545 C370 500 340 470 290 450 Z" fill="#127f93" />
      <path d="M330 450 C430 490 560 460 730 495 M390 615 C470 560 560 540 700 570" fill="none" stroke="#d8f6fa" strokeWidth="7" strokeLinecap="round" />

      {/* Forelock curl and long whiskers */}
      {curl('M1105 290 C1085 210 1010 150 1025 105 C1045 60 1100 90 1085 125 C1075 145 1050 135 1055 118', 18)}
      <g className="anim-whisker">
        {curl('M1140 398 C1220 350 1190 240 1280 195 C1340 170 1360 290 1445 292', 18)}
        {curl('M990 535 C1080 540 1120 640 1210 710 C1290 770 1370 690 1400 640 C1415 615 1440 610 1455 622', 20)}
      </g>
    </g>
  );
}
