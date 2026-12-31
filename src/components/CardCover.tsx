import { Sparkles } from 'lucide-react';

interface CardCoverProps {
  isOpen: boolean;
  guestName: string;
  eventTitle: string;
  lunarSubtitle: string;
  onOpen: () => void;
}

export function CardCover({
  isOpen,
  guestName,
  eventTitle,
  lunarSubtitle,
  onOpen,
}: CardCoverProps) {
  return (
    <div
      className={`cover-stage absolute inset-0 z-40 rounded-[12px] overflow-hidden ${
        isOpen ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      aria-hidden={isOpen}
      data-testid="card-cover"
      data-state={isOpen ? 'open' : 'closed'}
    >
      {/* Left Crimson Lacquered Door */}
      <div
        className={`cover-door-left absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-[#f8d068]/70 shadow-[inset_-24px_0_48px_rgba(0,0,0,0.45)] ${
          isOpen ? 'is-open' : ''
        }`}
        style={{
          background:
            'radial-gradient(circle at 100% 50%, #9b1220 0%, #6f0b16 58%, #47050c 100%)',
        }}
      >
        {/* Subtle silk brocade geometric corner motif */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.22]" preserveAspectRatio="none" viewBox="0 0 300 480" aria-hidden="true">
          <defs>
            <pattern id="leftLattice" width="44" height="44" patternUnits="userSpaceOnUse">
              <path d="M22 0 L44 22 L22 44 L0 22 Z" fill="none" stroke="#f7cf68" strokeWidth="0.9" />
              <circle cx="22" cy="22" r="4" fill="none" stroke="#f7cf68" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="300" height="480" fill="url(#leftLattice)" />
        </svg>

        {/* Inner gold hairline border */}
        <div className="pointer-events-none absolute inset-4 right-0 rounded-l-[8px] border border-r-0 border-[#f7cf68]/60" />

        {/* Left half of the Dong Son bronze-drum medallion aligned right on seam */}
        <svg
          viewBox="0 0 220 440"
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-[78%] w-auto opacity-65"
          aria-hidden="true"
        >
          <circle cx="220" cy="220" r="196" fill="none" stroke="#f7cf68" strokeWidth="2.5" />
          <circle cx="220" cy="220" r="176" fill="none" stroke="#fde49b" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="220" cy="220" r="144" fill="none" stroke="#f7cf68" strokeWidth="1.8" />
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = 90 + i * 12;
            return (
              <line
                key={angle}
                x1="220"
                y1="220"
                x2={220 + Math.cos((angle * Math.PI) / 180) * 172}
                y2={220 + Math.sin((angle * Math.PI) / 180) * 172}
                stroke="#f8d26f"
                strokeWidth="1"
                opacity="0.55"
              />
            );
          })}
        </svg>

        {/* Soft silk light sheen */}
        <div className="pointer-events-none absolute inset-0 tet-shimmer-sheen opacity-55" />

        {/* Top-left ornament corner */}
        <div className="pointer-events-none absolute top-6 left-6 h-10 w-10 border-t-2 border-l-2 border-[#fde49b]/80" />
        <div className="pointer-events-none absolute bottom-6 left-6 h-10 w-10 border-b-2 border-l-2 border-[#fde49b]/80" />
      </div>

      {/* Right Crimson Lacquered Door */}
      <div
        className={`cover-door-right absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l border-[#f8d068]/70 shadow-[inset_24px_0_48px_rgba(0,0,0,0.45)] ${
          isOpen ? 'is-open' : ''
        }`}
        style={{
          background:
            'radial-gradient(circle at 0% 50%, #9b1220 0%, #6f0b16 58%, #47050c 100%)',
        }}
      >
        <svg className="absolute inset-0 w-full h-full opacity-[0.22]" preserveAspectRatio="none" viewBox="0 0 300 480" aria-hidden="true">
          <defs>
            <pattern id="rightLattice" width="44" height="44" patternUnits="userSpaceOnUse">
              <path d="M22 0 L44 22 L22 44 L0 22 Z" fill="none" stroke="#f7cf68" strokeWidth="0.9" />
              <circle cx="22" cy="22" r="4" fill="none" stroke="#f7cf68" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="300" height="480" fill="url(#rightLattice)" />
        </svg>

        <div className="pointer-events-none absolute inset-4 left-0 rounded-r-[8px] border border-l-0 border-[#f7cf68]/60" />

        {/* Right half of the Dong Son bronze-drum medallion */}
        <svg
          viewBox="0 0 220 440"
          className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-[78%] w-auto opacity-65"
          aria-hidden="true"
        >
          <circle cx="0" cy="220" r="196" fill="none" stroke="#f7cf68" strokeWidth="2.5" />
          <circle cx="0" cy="220" r="176" fill="none" stroke="#fde49b" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="0" cy="220" r="144" fill="none" stroke="#f7cf68" strokeWidth="1.8" />
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = -90 + i * 12;
            return (
              <line
                key={angle}
                x1="0"
                y1="220"
                x2={Math.cos((angle * Math.PI) / 180) * 172}
                y2={220 + Math.sin((angle * Math.PI) / 180) * 172}
                stroke="#f8d26f"
                strokeWidth="1"
                opacity="0.55"
              />
            );
          })}
        </svg>

        <div className="pointer-events-none absolute inset-0 tet-shimmer-sheen opacity-55 [animation-delay:0.8s]" />

        <div className="pointer-events-none absolute top-6 right-6 h-10 w-10 border-t-2 border-r-2 border-[#fde49b]/80" />
        <div className="pointer-events-none absolute bottom-6 right-6 h-10 w-10 border-b-2 border-r-2 border-[#fde49b]/80" />
      </div>

      {/* Centered Cover Title & Golden Wax Seal Button (fades cleanly as doors swing) */}
      <div
        className={`relative z-50 flex h-full w-full flex-col items-center justify-center px-6 text-center transition-all duration-500 ${
          isOpen ? 'scale-110 opacity-0 pointer-events-none' : 'scale-100 opacity-100'
        }`}
      >
        <div
          className="pointer-events-none absolute h-[420px] w-[580px] max-w-[92%] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(96,8,18,0.82) 0%, rgba(96,8,18,0.45) 58%, rgba(96,8,18,0) 76%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col items-center">
          <p className="font-sans text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.28em] text-[#fce7a6]/95 mb-3 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
            Thiệp mời truyền thống · Rối kịch Tết
          </p>

          <h2 className="font-display font-bold tet-gold-text text-[42px] sm:text-[62px] md:text-[72px] leading-[1.1] tracking-tight mb-2">
            {eventTitle}
          </h2>

          <p className="font-display italic text-[17px] sm:text-[21px] text-[#ffe9b5] drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] mb-4">
            {lunarSubtitle}
          </p>

          {guestName ? (
            <p className="mb-7 max-w-md rounded-full border border-[#f7cf68]/50 bg-[#3c050c]/80 px-5 py-1.5 text-[14px] sm:text-[15px] text-[#fff1cb] shadow-[0_6px_20px_rgba(0,0,0,0.4)]">
              Trân trọng kính mời <span className="font-semibold text-[#ffe27a]">{guestName}</span>
            </p>
          ) : (
            <div className="mb-7 flex items-center gap-3 text-[#f7cf68]/85" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#f7cf68]" />
              <Sparkles className="h-4 w-4 text-[#ffe38a]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#f7cf68]" />
            </div>
          )}

          {/* Golden Medallion Wax Seal Button */}
          <button
            type="button"
            onClick={onOpen}
            className="anim-seal group relative flex h-[126px] w-[126px] sm:h-[138px] sm:w-[138px] cursor-pointer flex-col items-center justify-center rounded-full border-[3px] border-[#fff0b8] bg-gradient-to-br from-[#d91d2d] via-[#9e0d1c] to-[#630510] text-[#fff5d4] transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#ffe38c]/70"
          >
            <span
              className="pointer-events-none absolute inset-[6px] rounded-full border border-[#fde49b]/70 border-dashed"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute inset-0 rounded-full tet-shimmer-sheen opacity-60"
              aria-hidden="true"
            />
            <span className="font-display font-bold text-[19px] sm:text-[21px] leading-tight text-[#ffea9e] drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)]">
              Mở thiệp
            </span>
            <span className="mt-1 text-[11px] font-medium tracking-[0.14em] uppercase text-[#fce7a8]/95">
              Đinh Mùi 2027
            </span>
          </button>

          <p className="mt-6 rounded-full bg-[#4e060e]/65 px-4 py-1 font-display italic text-[14px] text-[#ffeba8] drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]">
            Chạm vào ấn vàng để mở sân khấu rồng phụng
          </p>
        </div>
      </div>
    </div>
  );
}
