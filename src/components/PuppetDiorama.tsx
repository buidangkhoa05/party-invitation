import { useState } from 'react';
import { DragonBody, DragonHead } from './diorama/Dragon';
import { GoatDefs, KidGoat, MotherGoat } from './diorama/Goats';
import { HorseDefs } from './diorama/Horse';
import { FarewellRibbon, HorseFarewell, OldYearScene, YearBanner, type IntroPhase } from './diorama/YearChange';
import { PhoenixBody, PhoenixDefs, PhoenixTail, PhoenixWing } from './diorama/Phoenix';
import { FolkCloud, Lantern, Meadow, NightScene, StageDefs, StageRings } from './diorama/Stage';

interface ParallaxOffset {
  x: number;
  y: number;
}

interface PuppetDioramaProps {
  parallax: ParallaxOffset;
  celebrating: boolean;
  isOpen: boolean;
  flightKey: number;
  intro: IntroPhase;
  onDragonClick: (clientX: number, clientY: number) => void;
  onPhoenixClick: (clientX: number, clientY: number) => void;
  onGoatClick: (clientX: number, clientY: number) => void;
}

export function PuppetDiorama({
  parallax,
  celebrating,
  isOpen,
  flightKey,
  intro,
  onDragonClick,
  onPhoenixClick,
  onGoatClick,
}: PuppetDioramaProps) {
  const [bellRinging, setBellRinging] = useState(false);

  const layerTransform = (depth: number) => ({
    transform: `translate3d(${(parallax.x * depth).toFixed(2)}px, ${(parallax.y * depth).toFixed(2)}px, 0)`,
    transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
  });

  const ringBell = (x: number, y: number) => {
    setBellRinging(false);
    window.requestAnimationFrame(() => {
      setBellRinging(true);
      window.setTimeout(() => setBellRinging(false), 1800);
    });
    onGoatClick(x, y);
  };

  /** Click + keyboard activation shared by the three mascots. */
  const interactive = (label: string, run: (x: number, y: number) => void) => ({
    className: 'cursor-pointer',
    role: 'button',
    tabIndex: 0,
    'aria-label': label,
    onClick: (e: React.MouseEvent<SVGGElement>) => run(e.clientX, e.clientY),
    onKeyDown: (e: React.KeyboardEvent<SVGGElement>) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      const rect = e.currentTarget.getBoundingClientRect();
      run(rect.left + rect.width / 2, rect.top + rect.height / 2);
    },
  });

  return (
    <div className="relative w-full max-w-[610px] mx-auto select-none" data-testid="puppet-diorama">
      <svg
        viewBox="345 95 840 940"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Sân khấu rối kịch Tết với Rồng vàng, Phụng hoàng, Dê mẹ và Dê con Đinh Mùi 2027 dưới ánh trăng rằm"
      >
        <defs>
          <StageDefs />
          <PhoenixDefs />
          <GoatDefs />
          <HorseDefs />
        </defs>

        <g style={layerTransform(2)}>
          <StageRings />
        </g>

        {/* remounted on every opening so the year-change timeline restarts */}
        <g key={`stage-${flightKey}`} clipPath="url(#stageCircleClip)">
          <g style={layerTransform(-4)}>
            <NightScene />
          </g>
          <g style={layerTransform(3)}>
            <Lantern />
          </g>
          <g style={layerTransform(6)} {...interactive('Dê mẹ và dê con Đinh Mùi 2027 — nhấn để rung chuông vàng', ringBell)}>
            <g className="tl-mother">
            <MotherGoat ringClass={`anim-bell ${bellRinging ? 'is-ringing' : ''}`} headClass="anim-goat-head" eyeClass="anim-eye" />
            </g>
            <g className="tl-kid">
              <g className="anim-goat-kid">
                <KidGoat eyeClass="anim-eye-kid" />
              </g>
            </g>
          </g>
          <g style={layerTransform(8)} pointerEvents="none">
            <Meadow />
          </g>
          {intro !== 'done' && (
            <>
              <OldYearScene />
              <HorseFarewell phase={intro} />
              <YearBanner />
            </>
          )}
        </g>
        {intro === 'playing' && <FarewellRibbon key={`bye-${flightKey}`} />}

        <g style={layerTransform(9)} pointerEvents="none">
          <FolkCloud x={545} y={348} fill="#12808c" className="anim-cloud-a" />
          <FolkCloud x={497} y={390} fill="#2a55c4" s={0.82} className="anim-cloud-b" />
          <FolkCloud x={478} y={556} fill="#9a5fd0" s={0.92} className="anim-cloud-a" />
          <FolkCloud x={520} y={928} fill="#12808c" className="anim-cloud-b" />
        </g>

        <g key={`dragon-${flightKey}`} className={`anim-dragon-entrance ${isOpen ? 'is-flying-in' : 'is-waiting'}`}>
          <g style={layerTransform(10)} {...interactive('Rồng vàng — nhấn để gọi hiệu ứng lấp lánh', onDragonClick)}>
            <g className={`anim-dragon-body ${celebrating ? 'is-celebrating' : ''}`}>
              <DragonBody />
              <g className="anim-dragon-head">
                <DragonHead />
              </g>
            </g>
          </g>
        </g>

        <g key={`phoenix-${flightKey}`} className={`anim-phoenix-entrance ${isOpen ? 'is-flying-in' : 'is-waiting'}`}>
          <g style={layerTransform(11)} {...interactive('Phụng hoàng — nhấn để tung cánh pháo hoa', onPhoenixClick)}>
            <g className={`anim-phoenix-wrap ${celebrating ? 'is-celebrating' : ''}`}>
              <g transform="translate(880 110) scale(0.4)">
                <g className="anim-phoenix-tail">
                  <PhoenixTail />
                </g>
                <g className="anim-phoenix-wing">
                  <PhoenixWing />
                </g>
                <PhoenixBody />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
