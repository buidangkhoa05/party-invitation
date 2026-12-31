import { useState } from 'react';

interface CoupletColumnProps {
  words: readonly string[];
  side: 'left' | 'right';
  onCrackersClick?: (clientX: number, clientY: number) => void;
}

export function CoupletColumn({ words, side, onCrackersClick }: CoupletColumnProps) {
  const [bursting, setBursting] = useState(false);

  const handleFirecrackerClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setBursting(false);
    // Allow CSS animation re-trigger on rapid clicks
    window.requestAnimationFrame(() => {
      setBursting(true);
      window.setTimeout(() => setBursting(false), 1400);
    });
    onCrackersClick?.(e.clientX, e.clientY);
  };

  return (
    <div
      className={`flex flex-col items-center select-none ${
        side === 'left' ? 'anim-sway' : 'anim-sway [animation-delay:0.9s]'
      }`}
    >
      {/* Golden hanging cord */}
      <div className="w-[2px] h-4 bg-gradient-to-b from-[#fce69f] to-[#d99d2a]" aria-hidden="true" />
      <div
        className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#fff2be] to-[#c7861b] shadow-[0_0_8px_rgba(255,214,102,0.7)] -mb-1 z-10"
        aria-hidden="true"
      />

      {/* Red Couplet Banner (Câu đối đỏ) */}
      <div
        className="relative flex flex-col items-center justify-between py-3 px-2 rounded-[5px] border-2 border-[#f7cf68] shadow-[0_8px_20px_rgba(0,0,0,0.45),inset_0_0_12px_rgba(0,0,0,0.35)]"
        style={{
          background:
            'linear-gradient(180deg, #b81523 0%, #8f0f1a 52%, #a81421 100%)',
          minWidth: '46px',
        }}
        aria-label={`Câu đối: ${words.join(' ')}`}
      >
        {/* Subtle inner hairline frame */}
        <div
          className="pointer-events-none absolute inset-[3px] rounded-[2px] border border-[#fde49b]/45"
          aria-hidden="true"
        />
        {/* Corner studs */}
        <span className="absolute top-1 left-1 w-1 h-1 rounded-full bg-[#fde49b]" aria-hidden="true" />
        <span className="absolute top-1 right-1 w-1 h-1 rounded-full bg-[#fde49b]" aria-hidden="true" />
        <span className="absolute bottom-1 left-1 w-1 h-1 rounded-full bg-[#fde49b]" aria-hidden="true" />
        <span className="absolute bottom-1 right-1 w-1 h-1 rounded-full bg-[#fde49b]" aria-hidden="true" />

        <div className="flex flex-col items-center gap-[5px] py-0.5">
          {words.map((word, idx) => (
            <span
              key={`${side}-${word}-${idx}`}
              className="font-display font-bold text-[15px] xl:text-[16px] leading-[1.15] text-[#ffe99e] drop-shadow-[0_1.5px_2px_rgba(32,2,6,0.95)]"
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* Hanging Red Firecrackers (Dây pháo Tết) */}
      <button
        type="button"
        onClick={handleFirecrackerClick}
        aria-label={side === 'left' ? 'Bắn pháo bên trái' : 'Bắn pháo bên phải'}
        title="Nhấn để đốt pháo lấp lánh"
        className={`group mt-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fde49b] rounded-md transition-transform hover:scale-105 ${
          bursting ? 'anim-cracker-burst' : ''
        }`}
      >
        <svg width="56" height="122" viewBox="0 0 56 122" fill="none" aria-hidden="true">
          {/* Central gold cord */}
          <line x1="28" y1="0" x2="28" y2="98" stroke="#f7cf68" strokeWidth="2.2" strokeLinecap="round" />

          {/* 5 pairs of angled red firecrackers with gold rims */}
          {[14, 30, 46, 62, 78].map((y, idx) => (
            <g key={y}>
              {/* Left cracker */}
              <g transform={`translate(27 ${y}) rotate(-32)`}>
                <rect x="-20" y="-4.5" width="20" height="9" rx="2" fill="url(#crackerGrad)" stroke="#ffd66b" strokeWidth="0.9" />
                <rect x="-17" y="-4.5" width="2.5" height="9" fill="#ffd970" opacity="0.85" />
                <rect x="-6" y="-4.5" width="2.5" height="9" fill="#ffd970" opacity="0.85" />
              </g>
              {/* Right cracker */}
              <g transform={`translate(29 ${y + 3}) rotate(32)`}>
                <rect x="0" y="-4.5" width="20" height="9" rx="2" fill="url(#crackerGrad)" stroke="#ffd66b" strokeWidth="0.9" />
                <rect x="3.5" y="-4.5" width="2.5" height="9" fill="#ffd970" opacity="0.85" />
                <rect x="14.5" y="-4.5" width="2.5" height="9" fill="#ffd970" opacity="0.85" />
              </g>
              {/* Center knot */}
              <circle cx="28" cy={y + 1.5} r="2.2" fill="#ffe694" />
              {/* Tiny spark twinkle during burst */}
              {bursting && (
                <circle
                  cx={idx % 2 === 0 ? 10 : 46}
                  cy={y - 2}
                  r="4"
                  fill="#fff4c4"
                  opacity="0.95"
                />
              )}
            </g>
          ))}

          {/* Bottom 5-point golden star tassel */}
          <g transform="translate(28 103)">
            <path
              d="M0 -11 L3.3 -3.5 L11.5 -3.5 L5 1.8 L7.4 9.8 L0 5.1 L-7.4 9.8 L-5 1.8 L-11.5 -3.5 L-3.3 -3.5 Z"
              fill="url(#starGold)"
              stroke="#fff4c8"
              strokeWidth="0.9"
              className="group-hover:brightness-110 transition-all"
            />
          </g>

          <defs>
            <linearGradient id="crackerGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff4d4d" />
              <stop offset="50%" stopColor="#d11924" />
              <stop offset="100%" stopColor="#8f0d16" />
            </linearGradient>
            <linearGradient id="starGold" x1="0" y1="-11" x2="0" y2="11" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fff7cc" />
              <stop offset="55%" stopColor="#f8ca4a" />
              <stop offset="100%" stopColor="#c47e14" />
            </linearGradient>
          </defs>
        </svg>
      </button>
    </div>
  );
}

export function CherryBlossomBranch() {
  const blossoms = [
    { x: 34, y: 38, s: 1.05, r: 10 },
    { x: 64, y: 28, s: 0.9, r: 35 },
    { x: 56, y: 54, s: 1.15, r: -15 },
    { x: 94, y: 42, s: 0.95, r: 22 },
    { x: 118, y: 66, s: 0.82, r: 48 },
    { x: 78, y: 76, s: 0.88, r: -28 },
    { x: 36, y: 74, s: 0.8, r: 12 },
    { x: 140, y: 52, s: 0.68, r: 18 },
    { x: 106, y: 24, s: 0.72, r: -8 },
    { x: 16, y: 56, s: 0.78, r: 5 },
  ];

  return (
    <svg
      className="pointer-events-none select-none anim-branch-left drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)]"
      width="176"
      height="112"
      viewBox="0 0 176 112"
      fill="none"
      aria-hidden="true"
    >
      {/* Woody branches */}
      <path
        d="M-6 -4 C24 22, 56 32, 98 42 C122 48, 146 58, 166 72"
        stroke="#4f221b"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M42 26 C62 18, 92 20, 122 24"
        stroke="#5c2820"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M52 32 C62 56, 78 72, 102 88"
        stroke="#5c2820"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M28 24 C22 48, 22 66, 30 88"
        stroke="#4f221b"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Buds */}
      <circle cx="156" cy="64" r="3.5" fill="#ff749c" />
      <circle cx="128" cy="24" r="3" fill="#ff8fb0" />
      <circle cx="104" cy="90" r="3" fill="#ff749c" />

      {/* 5-petal Peach / Cherry Blossoms (Hoa đào) */}
      {blossoms.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.r}) scale(${b.s})`}>
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-8.5"
              rx="5.2"
              ry="7.6"
              transform={`rotate(${deg})`}
              fill={i % 2 === 0 ? '#ff99b8' : '#ffb8ce'}
              stroke="#ffe0ea"
              strokeWidth="0.6"
            />
          ))}
          <circle cx="0" cy="0" r="3.5" fill="#d42b5f" />
          <circle cx="0" cy="0" r="1.7" fill="#ffe68c" />
        </g>
      ))}
    </svg>
  );
}

export function ApricotBlossomBranch() {
  const blossoms = [
    { x: 142, y: 36, s: 1.05, r: -14 },
    { x: 112, y: 28, s: 0.92, r: 24 },
    { x: 120, y: 56, s: 1.15, r: 8 },
    { x: 82, y: 46, s: 0.94, r: -22 },
    { x: 58, y: 68, s: 0.84, r: 16 },
    { x: 96, y: 76, s: 0.88, r: 30 },
    { x: 144, y: 72, s: 0.8, r: -12 },
    { x: 38, y: 52, s: 0.68, r: -8 },
    { x: 70, y: 26, s: 0.72, r: 12 },
    { x: 160, y: 56, s: 0.78, r: 22 },
  ];

  return (
    <svg
      className="pointer-events-none select-none anim-branch-right drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)]"
      width="176"
      height="112"
      viewBox="0 0 176 112"
      fill="none"
      aria-hidden="true"
    >
      {/* Woody branches */}
      <path
        d="M182 -4 C152 22, 120 32, 78 42 C54 48, 30 58, 10 72"
        stroke="#4f221b"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M134 26 C114 18, 84 20, 54 24"
        stroke="#5c2820"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M124 32 C114 56, 98 72, 74 88"
        stroke="#5c2820"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M148 24 C154 48, 154 66, 146 88"
        stroke="#4f221b"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Buds */}
      <circle cx="20" cy="64" r="3.5" fill="#ffd942" />
      <circle cx="48" cy="24" r="3" fill="#ffca2c" />
      <circle cx="72" cy="90" r="3" fill="#ffd942" />

      {/* 5-petal Golden Apricot Blossoms (Hoa mai) */}
      {blossoms.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.r}) scale(${b.s})`}>
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-8.5"
              rx="5.4"
              ry="7.4"
              transform={`rotate(${deg})`}
              fill={i % 2 === 0 ? '#ffd538' : '#ffe673'}
              stroke="#fff4b8"
              strokeWidth="0.6"
            />
          ))}
          <circle cx="0" cy="0" r="3.6" fill="#c95b0c" />
          <circle cx="0" cy="0" r="1.6" fill="#fff2a6" />
        </g>
      ))}
    </svg>
  );
}

interface HostEmblemBadgeProps {
  logoDataUrl: string | null;
  onClick?: () => void;
}

export function HostEmblemBadge({ logoDataUrl, onClick }: HostEmblemBadgeProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title="Nhấn để tùy chỉnh logo hoặc thông tin thiệp"
      aria-label="Biểu trưng tiệc tất niên — nhấn để tùy chỉnh thiệp"
      className="group relative mx-auto flex h-[76px] w-[76px] items-center justify-center overflow-hidden rounded-[18px] border-[3px] border-[#f4c95d] bg-gradient-to-br from-[#fffdf6] via-[#fbf2dc] to-[#ecd8ac] shadow-[0_8px_22px_rgba(0,0,0,0.38),0_0_20px_rgba(253,219,116,0.3)] transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fff1be] cursor-pointer"
    >
      {logoDataUrl ? (
        <img
          src={logoDataUrl}
          alt="Logo đơn vị tổ chức"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain p-1.5"
        />
      ) : (
        <svg viewBox="0 0 80 80" className="h-[64px] w-[64px]" aria-hidden="true">
          <defs>
            <linearGradient id="sealRed" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c11d2c" />
              <stop offset="100%" stopColor="#7a0b15" />
            </linearGradient>
            <linearGradient id="sealGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff2b8" />
              <stop offset="100%" stopColor="#d9961d" />
            </linearGradient>
          </defs>
          {/* Decorative circular seal crest */}
          <circle cx="40" cy="40" r="34" fill="url(#sealRed)" stroke="url(#sealGold)" strokeWidth="2.4" />
          <circle cx="40" cy="40" r="28" fill="none" stroke="#fde49b" strokeWidth="1" strokeDasharray="3 2.5" opacity="0.8" />
          {/* Stylized golden lantern + spark motif */}
          <path d="M40 12 L40 17" stroke="#fde49b" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="40" cy="27" rx="11" ry="9" fill="#f7be45" stroke="#fff3c4" strokeWidth="1.2" />
          <path d="M34 19 Q40 27 34 35 M46 19 Q40 27 46 35 M40 18 L40 36" stroke="#a6121f" strokeWidth="1" opacity="0.65" />
          <rect x="35" y="16" width="10" height="2.6" rx="1" fill="#fde49b" />
          <rect x="35" y="35" width="10" height="2.6" rx="1" fill="#fde49b" />
          {/* Year text */}
          <text
            x="40"
            y="53"
            textAnchor="middle"
            fill="#fff2be"
            fontSize="13.5"
            fontWeight="700"
            fontFamily="Playfair Display, serif"
          >
            2027
          </text>
          <text
            x="40"
            y="63"
            textAnchor="middle"
            fill="#f9d87f"
            fontSize="7.4"
            letterSpacing="0.9"
            fontWeight="600"
            fontFamily="Be Vietnam Pro, sans-serif"
          >
            ĐINH MÙI
          </text>
        </svg>
      )}
      <span
        className="pointer-events-none absolute inset-0 rounded-[15px] tet-shimmer-sheen opacity-65"
        aria-hidden="true"
      />
    </button>
  );
}
