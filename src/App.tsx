import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { CardCover } from './components/CardCover';
import { InvitationModal } from './components/InvitationModal';
import { PuppetDiorama } from './components/PuppetDiorama';
import {
  ApricotBlossomBranch,
  CherryBlossomBranch,
  CoupletColumn,
  HostEmblemBadge,
} from './components/SideOrnamentColumn';
import {
  SparkleBurstRequest,
  SparkleFireworksCanvas,
} from './components/SparkleFireworksCanvas';
import {
  computeCountdown,
  DEFAULT_INVITATION,
  formatCountdownVi,
  InvitationConfig,
  LEFT_COUPLET,
  parseInvitationQuery,
  RIGHT_COUPLET,
  sanitizeInvitationConfig,
  STORAGE_KEY,
} from './utils/invitation';
import { soundEngine } from './utils/sound';

function loadInitialState(): { config: InvitationConfig; autostart: boolean } {
  if (typeof window === 'undefined') {
    return { config: { ...DEFAULT_INVITATION }, autostart: false };
  }

  let stored: Partial<InvitationConfig> | null = null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as Partial<InvitationConfig>;
    }
  } catch {
    stored = null;
  }

  const base = sanitizeInvitationConfig(stored);
  const query = parseInvitationQuery(window.location.search);

  return {
    config: query.guestName ? { ...base, guestName: query.guestName } : base,
    autostart: query.autostart,
  };
}

export default function App() {
  const initial = useMemo(() => loadInitialState(), []);
  const [config, setConfig] = useState<InvitationConfig>(initial.config);
  const [isOpen, setIsOpen] = useState<boolean>(initial.autostart);
  const [flightKey, setFlightKey] = useState<number>(initial.autostart ? 1 : 0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [celebrating, setCelebrating] = useState<boolean>(false);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [parallax, setParallax] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [burstRequest, setBurstRequest] = useState<SparkleBurstRequest | null>(null);
  const [inlineToast, setInlineToast] = useState<string | null>(null);

  const burstSeqRef = useRef(0);
  const celebrateTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const cardStageRef = useRef<HTMLDivElement | null>(null);

  const showNotice = useCallback((text: string) => {
    setInlineToast(text);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setInlineToast(null), 2800);
  }, []);

  const triggerBurst = useCallback((kind: SparkleBurstRequest['kind'], x?: number, y?: number) => {
    burstSeqRef.current += 1;
    setBurstRequest({ id: burstSeqRef.current, kind, x, y });
  }, []);

  // Persist config changes locally
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore quota errors in restricted browsers
    }
  }, [config]);

  // Live countdown ticker
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Clean up timers and ambient audio on unmount
  useEffect(() => {
    return () => {
      soundEngine.stopAmbientMelody();
      if (celebrateTimerRef.current !== null) {
        window.clearTimeout(celebrateTimerRef.current);
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Smooth mouse-driven multi-layer parallax
  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Math.max(-1, Math.min(1, nx * 2)),
      y: Math.max(-1, Math.min(1, ny * 2)),
    });
  };

  const handleStageMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const handleOpenCard = () => {
    setIsOpen(true);
    setFlightKey((k) => k + 1);
    soundEngine.playCoverOpen();
    triggerBurst('celebration');
    // Staggered golden sparkle trail along the dragon & phoenix swooping flight paths
    window.setTimeout(() => triggerBurst('sparkle', window.innerWidth * 0.16, window.innerHeight * 0.44), 450);
    window.setTimeout(() => triggerBurst('sparkle', window.innerWidth * 0.56, window.innerHeight * 0.36), 580);
    window.setTimeout(() => triggerBurst('sparkle', window.innerWidth * 0.28, window.innerHeight * 0.34), 1150);
    window.setTimeout(() => triggerBurst('sparkle', window.innerWidth * 0.46, window.innerHeight * 0.32), 1280);
    window.setTimeout(() => triggerBurst('sparkle', window.innerWidth * 0.36, window.innerHeight * 0.32), 1920);
  };

  const handleReplayCover = () => {
    setCelebrating(false);
    setIsOpen(false);
    soundEngine.playBellChime();
  };

  const handleSummonDragonPhoenix = () => {
    setCelebrating(false);
    if (celebrateTimerRef.current !== null) {
      window.clearTimeout(celebrateTimerRef.current);
    }
    window.requestAnimationFrame(() => {
      setCelebrating(true);
      triggerBurst('celebration');
      soundEngine.playCelebrationFanfare();
      showNotice('Rồng phụng sum vầy · Phúc lộc đầy nhà');
      celebrateTimerRef.current = window.setTimeout(() => {
        setCelebrating(false);
      }, 2400);
    });
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
    if (next) {
      soundEngine.playBellChime();
    }
  };

  const handleDragonClick = (x: number, y: number) => {
    soundEngine.playCelebrationFanfare();
    triggerBurst('sparkle', x, y);
    triggerBurst('firework', window.innerWidth * 0.14, window.innerHeight * 0.18);
    showNotice('Rồng vàng khai xuân đại cát');
  };

  const handlePhoenixClick = (x: number, y: number) => {
    soundEngine.playBellChime();
    triggerBurst('sparkle', x, y);
    triggerBurst('firework', window.innerWidth * 0.86, window.innerHeight * 0.18);
    showNotice('Phụng hoàng tung cánh bình an');
  };

  const handleGoatClick = (x: number, y: number) => {
    soundEngine.playBellChime();
    triggerBurst('sparkle', x, y);
    showNotice('Đinh Mùi 2027 · Vạn sự hanh thông');
  };

  const handleCrackersClick = (x: number, y: number) => {
    soundEngine.playFireworkPop();
    triggerBurst('crackers', x, y);
  };

  const countdown = computeCountdown(config.targetIso, nowMs);
  const countdownText = formatCountdownVi(countdown);

  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden flex flex-col items-center justify-center px-3 py-6 sm:px-6 sm:py-8 md:px-10"
      data-card-state={isOpen ? 'open' : 'closed'}
      data-celebrating={celebrating ? 'true' : 'false'}
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #8a101d 0%, #5c0912 58%, #3c050b 100%)',
      }}
    >
      {/* Sunburst Rays Backdrop */}
      <div
        className="pointer-events-none fixed left-1/2 top-1/2 h-[140vmax] w-[140vmax] -translate-x-1/2 -translate-y-1/2 tet-sunburst opacity-85"
        aria-hidden="true"
      />

      {/* Subtle folk silhouette arches & golden corner firework bursts matching sketch */}
      <svg
        className="pointer-events-none fixed inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 900"
        aria-hidden="true"
      >
        <g opacity="0.2">
          <path d="M-40 160 Q140 80 280 260 Q120 260 -40 340 Z" fill="#2d0206" />
          <path d="M1480 120 Q1300 40 1160 220 Q1340 240 1480 340 Z" fill="#2d0206" />
          <path d="M-20 760 Q180 680 340 880 L-20 920 Z" fill="#2d0206" />
          <path d="M1460 720 Q1260 660 1120 880 L1460 920 Z" fill="#2d0206" />
        </g>

        {/* Faint Đông Sơn bronze-drum rings behind the card */}
        <g transform="translate(720 450)" fill="none" stroke="#f7b84a" opacity="0.14">
          <circle r="430" strokeWidth="6" />
          <circle r="470" strokeWidth="34" strokeDasharray="10 26" />
          <circle r="510" strokeWidth="5" />
          <circle r="580" strokeWidth="70" strokeDasharray="18 74" />
          <circle r="640" strokeWidth="6" />
        </g>

        {/* Corner stylized gold firework burst: top-left */}
        <g transform="translate(260 74)" opacity="0.72">
          {Array.from({ length: 18 }).map((_, i) => {
            const ang = (i * 20 * Math.PI) / 180;
            const r1 = 10;
            const r2 = i % 2 === 0 ? 54 : 38;
            return (
              <g key={i}>
                <line
                  x1={Math.cos(ang) * r1}
                  y1={Math.sin(ang) * r1}
                  x2={Math.cos(ang) * r2}
                  y2={Math.sin(ang) * r2}
                  stroke={i % 2 === 0 ? '#ffe078' : '#ffb86b'}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle
                  cx={Math.cos(ang) * (r2 + 5)}
                  cy={Math.sin(ang) * (r2 + 5)}
                  r="2.2"
                  fill="#fff4c4"
                />
              </g>
            );
          })}
        </g>

        {/* Corner stylized pink-gold firework burst: top-right */}
        <g transform="translate(1392 140)" opacity="0.58">
          {Array.from({ length: 16 }).map((_, i) => {
            const ang = (i * 22.5 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={Math.cos(ang) * 14}
                y1={Math.sin(ang) * 14}
                x2={Math.cos(ang) * (i % 2 === 0 ? 96 : 64)}
                y2={Math.sin(ang) * (i % 2 === 0 ? 96 : 64)}
                stroke={i % 2 === 0 ? '#ff9ebb' : '#ffd87a'}
                strokeWidth="4"
                strokeLinecap="round"
              />
            );
          })}
        </g>

        {/* Corner stylized gold firework burst: bottom-left */}
        <g transform="translate(26 730)" opacity="0.72">
          {Array.from({ length: 16 }).map((_, i) => {
            const ang = (i * 22.5 * Math.PI) / 180;
            const r2 = i % 2 === 0 ? 78 : 56;
            return (
              <g key={i}>
                <line
                  x1={Math.cos(ang) * 12}
                  y1={Math.sin(ang) * 12}
                  x2={Math.cos(ang) * r2}
                  y2={Math.sin(ang) * r2}
                  stroke="#ffda6b"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle
                  cx={Math.cos(ang) * (r2 + 8)}
                  cy={Math.sin(ang) * (r2 + 8)}
                  r="3"
                  fill="#fff3bf"
                />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Canvas Fireworks, Twinkling Stars & Drifting Blossom Petals */}
      <SparkleFireworksCanvas burstRequest={burstRequest} celebrating={celebrating} />

      {/* Main Invitation Stage Container */}
      <main className="relative z-30 w-full max-w-[1220px] flex flex-col items-center">
        {/* Braided Golden Rope Card Wrapper */}
        <div
          ref={cardStageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="relative w-full tet-rope-border"
        >
          {/* Overlapping Top-Left Cherry Blossom Branch (Hoa đào) */}
          <div className="pointer-events-none absolute -left-5 -top-7 sm:-left-7 sm:-top-8 z-50 w-[132px] sm:w-[176px]">
            <CherryBlossomBranch />
          </div>

          {/* Overlapping Top-Right Apricot Blossom Branch (Hoa mai) */}
          <div className="pointer-events-none absolute -right-5 -top-7 sm:-right-7 sm:-top-8 z-50 w-[132px] sm:w-[176px]">
            <ApricotBlossomBranch />
          </div>

          {/* Inner Crimson Silk Stage Card */}
          <div
            className="relative w-full min-h-[540px] lg:min-h-[600px] overflow-hidden rounded-[12px] px-3 py-5 sm:px-5 sm:py-6 md:px-6 md:py-7"
            style={{
              background:
                'radial-gradient(circle at 28% 50%, #b01624 0%, #8e0f1c 48%, #6d0a14 100%)',
            }}
          >
            {/* Flowing Golden Silk Ribbons Top & Bottom */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 1200 620"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M-10 -10 H1210 V18 Q910 58 620 38 Q310 -8 -10 62 Z" fill="#d91c24" />
              <path d="M-10 630 H1210 V578 Q910 612 620 592 Q320 570 -10 584 Z" fill="#d91c24" />
              <path
                d="M-10 42 Q310 -8 620 38 T1210 18"
                fill="none"
                stroke="#f5c956"
                strokeWidth="2.5"
                opacity="0.72"
              />
              <path
                d="M-10 56 Q340 12 650 54 T1210 34"
                fill="none"
                stroke="#ffe79e"
                strokeWidth="1.1"
                opacity="0.52"
              />
              <path
                d="M-10 578 Q290 618 620 582 T1210 598"
                fill="none"
                stroke="#f5c956"
                strokeWidth="2.4"
                opacity="0.7"
              />
              <path
                d="M-10 592 Q320 626 680 594 T1210 578"
                fill="none"
                stroke="#ffe79e"
                strokeWidth="1.1"
                opacity="0.48"
              />
              {/* Subtle floating gold dust ellipses */}
              {[
                { x: 640, y: 120, r: 5 },
                { x: 740, y: 68, r: 3.5 },
                { x: 1090, y: 95, r: 4.5 },
                { x: 615, y: 495, r: 6 },
                { x: 695, y: 540, r: 4 },
                { x: 960, y: 560, r: 5 },
              ].map((d, i) => (
                <ellipse key={i} cx={d.x} cy={d.y} rx={d.r * 1.4} ry={d.r * 0.7} fill="#ffd970" opacity="0.4" />
              ))}
            </svg>

            {/* Delicate ambient shimmer sheen over card */}
            <div
              className="pointer-events-none absolute inset-0 tet-shimmer-sheen opacity-30"
              aria-hidden="true"
            />

            {/* Main Symmetric Grid Layout matching sketch: Left Couplet | Diorama | Invitation Copy | Right Couplet */}
            <div
              className={`relative z-10 grid grid-cols-1 items-center gap-5 lg:grid-cols-[60px_minmax(0,1.5fr)_minmax(0,1fr)_60px] lg:gap-4 transition-all duration-1000 ${
                isOpen ? 'opacity-100 scale-100' : 'opacity-60 scale-[0.98]'
              }`}
            >
              {/* Left Vertical Couplet + Firecrackers (desktop flank) */}
              <div className="hidden lg:flex flex-col items-center justify-center self-center pt-10">
                <CoupletColumn
                  words={LEFT_COUPLET}
                  side="left"
                  onCrackersClick={handleCrackersClick}
                />
              </div>

              {/* Center-Left Hero Puppet Theater Diorama */}
              <div className="flex items-center justify-center px-1 sm:px-3 lg:px-0">
                <PuppetDiorama
                  parallax={parallax}
                  celebrating={celebrating}
                  isOpen={isOpen}
                  flightKey={flightKey}
                  onDragonClick={handleDragonClick}
                  onPhoenixClick={handlePhoenixClick}
                  onGoatClick={handleGoatClick}
                />
              </div>

              {/* Center-Right Invitation Typography & Controls */}
              <div className="flex flex-col items-center text-center px-2 sm:px-6 lg:px-1">
                {/* Host Emblem / Seal Badge */}
                <div className="mb-3.5">
                  <HostEmblemBadge
                    logoDataUrl={config.logoDataUrl}
                    onClick={() => setModalOpen(true)}
                  />
                </div>

                {/* Eyebrow */}
                <p className="text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.26em] text-[#fde9b8]/92">
                  Trân trọng kính mời
                </p>

                {/* Main Title */}
                <h1 className="mt-1 font-display font-bold tet-gold-text text-[40px] sm:text-[52px] xl:text-[56px] leading-[1.08] tracking-tight">
                  {config.eventTitle}
                </h1>

                {/* Lunar Year Subtitle */}
                <p className="mt-1 font-display italic text-[16px] sm:text-[18px] text-[#ffe9b8]">
                  {config.lunarSubtitle}
                </p>

                {/* Editable Guest Name Line */}
                <div className="mt-4 flex w-full max-w-[390px] items-baseline justify-center gap-2 text-[15px] text-[#fff4d8]">
                  <label htmlFor="guest-name-inline" className="shrink-0 font-medium text-[#ffebbd]">
                    Anh/Chị:
                  </label>
                  <input
                    id="guest-name-inline"
                    type="text"
                    maxLength={60}
                    value={config.guestName}
                    onChange={(e) => setConfig({ ...config, guestName: e.target.value })}
                    placeholder="Nhập tên khách mời..."
                    className="w-full min-w-0 border-b border-dotted border-[#ffe296]/80 bg-transparent pb-0.5 text-center leading-tight font-medium text-[#ffe899] placeholder:text-[#ffe7b8]/45 focus:border-[#fff3c4] focus:outline-none"
                  />
                </div>

                {/* Invitation Message */}
                <p className="mt-3 max-w-[390px] text-[14px] sm:text-[14.5px] leading-[1.58] text-[#fff2d4]/95">
                  {config.message}
                </p>

                {/* Live Countdown */}
                <p
                  className="mt-2.5 text-[15px] sm:text-[16px] font-semibold text-[#ffe37d] tabular-nums drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]"
                  data-testid="countdown-text"
                >
                  {countdownText}
                </p>

                {/* Upper Golden Hairline Divider */}
                <div
                  className="my-4 h-px w-full max-w-[390px] bg-gradient-to-r from-transparent via-[#f6cb5a]/75 to-transparent"
                  aria-hidden="true"
                />

                {/* Event Details Stack (mirrors sketch) */}
                <dl className="flex w-full max-w-[390px] flex-col gap-3 text-center">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f9d782]/90">
                      Thời gian
                    </dt>
                    <dd className="mt-0.5 text-[15px] font-medium text-[#fff4d6]">
                      {config.dateTimeDisplay}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f9d782]/90">
                      Địa điểm
                    </dt>
                    <dd className="mt-0.5 text-[15px] font-medium text-[#fff4d6]">
                      <button
                        type="button"
                        onClick={() => setModalOpen(true)}
                        className="cursor-pointer rounded transition-colors hover:text-[#ffe27a] focus:outline-none focus-visible:underline"
                        title="Nhấn để cập nhật địa điểm"
                      >
                        {config.venue}
                      </button>
                    </dd>
                  </div>
                </dl>

                {/* Lower Golden Hairline Divider */}
                <div
                  className="my-4 h-px w-full max-w-[390px] bg-gradient-to-r from-transparent via-[#f6cb5a]/75 to-transparent"
                  aria-hidden="true"
                />

                {/* Blessing Line */}
                <p className="font-display italic text-[14.5px] sm:text-[15.5px] text-[#ffe9b5]">
                  {config.blessingLine}
                </p>

                {/* 3 Outlined Golden Action Buttons matching sketch */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={handleSummonDragonPhoenix}
                    className="min-h-[40px] cursor-pointer rounded-full border border-[#f5c956] bg-[#5f0811]/35 px-3.5 py-2 text-[13px] font-medium text-[#fff2cc] transition-all duration-200 hover:bg-[#f5c956] hover:text-[#3e060c] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe599] whitespace-nowrap"
                  >
                    Gọi rồng phụng
                  </button>

                  <button
                    type="button"
                    onClick={handleReplayCover}
                    className="min-h-[40px] cursor-pointer rounded-full border border-[#f5c956] bg-[#5f0811]/35 px-3.5 py-2 text-[13px] font-medium text-[#fff2cc] transition-all duration-200 hover:bg-[#f5c956] hover:text-[#3e060c] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe599] whitespace-nowrap"
                  >
                    Mở lại thiệp
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleSound}
                    aria-pressed={!soundEnabled}
                    className="min-h-[40px] cursor-pointer rounded-full border border-[#f5c956] bg-[#5f0811]/35 px-3.5 py-2 text-[13px] font-medium text-[#fff2cc] transition-all duration-200 hover:bg-[#f5c956] hover:text-[#3e060c] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe599] whitespace-nowrap"
                  >
                    {soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
                  </button>
                </div>

                {/* Mobile couplets strip stacked cleanly so neither 7-word line orphans a word */}
                <div className="mt-5 flex w-full max-w-[390px] flex-col items-center justify-center gap-1 border-t border-[#f7cf68]/30 pt-3.5 text-[12.5px] text-[#ffe89e] lg:hidden">
                  <span className="font-display font-semibold whitespace-nowrap">{LEFT_COUPLET.join(' ')}</span>
                  <span className="font-display font-semibold whitespace-nowrap">{RIGHT_COUPLET.join(' ')}</span>
                </div>
              </div>

              {/* Right Vertical Couplet + Firecrackers (desktop flank) */}
              <div className="hidden lg:flex flex-col items-center justify-center self-center pt-10">
                <CoupletColumn
                  words={RIGHT_COUPLET}
                  side="right"
                  onCrackersClick={handleCrackersClick}
                />
              </div>
            </div>

            {/* Transient celebration / interaction toast inside stage */}
            {inlineToast && (
              <div
                role="status"
                aria-live="polite"
                className="pointer-events-none absolute left-1/2 top-4 z-30 -translate-x-1/2 rounded-full border border-[#ffe287]/75 bg-[#3e040a]/90 px-4 py-1.5 font-display italic text-[14px] text-[#fff0c4] shadow-[0_8px_24px_rgba(0,0,0,0.45)] whitespace-nowrap"
              >
                {inlineToast}
              </div>
            )}

            {/* 3D Folding Lacquered Puppet-Theater Cover */}
            <CardCover
              isOpen={isOpen}
              guestName={config.guestName}
              eventTitle={config.eventTitle}
              lunarSubtitle={config.lunarSubtitle}
              onOpen={handleOpenCard}
            />
          </div>
        </div>

        {/* Discreet Utility Footer Outside Card */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-[12.5px] text-[#ffe8b8]/80">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#f5c956]/40 bg-[#49070f]/75 px-3.5 py-1.5 font-medium text-[#fff0c7] transition-colors hover:border-[#f5c956] hover:bg-[#6e0c18] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe599] whitespace-nowrap"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Tùy chỉnh thiệp
          </button>
        </div>
      </main>

      {/* Customization Modal */}
      <InvitationModal
        open={modalOpen}
        config={config}
        onClose={() => setModalOpen(false)}
        onSave={(next) => {
          setConfig(next);
          showNotice('Đã lưu thông tin thiệp mời');
        }}
      />
    </div>
  );
}
