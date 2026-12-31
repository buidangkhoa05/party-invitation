import { useEffect, useRef } from 'react';

export interface SparkleBurstRequest {
  id: number;
  x?: number;
  y?: number;
  kind: 'firework' | 'celebration' | 'sparkle' | 'crackers';
}

interface SparkleFireworksCanvasProps {
  burstRequest: SparkleBurstRequest | null;
  celebrating: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  alpha: number;
  gravity: number;
  drag: number;
  shape: 'dot' | 'star' | 'streak';
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  w: number;
  h: number;
  color: string;
  alpha: number;
  phase: number;
}

interface Twinkle {
  x: number;
  y: number;
  size: number;
  phase: number;
  speed: number;
  color: string;
}

const FIREWORK_PALETTES = [
  ['#fff5c4', '#ffd859', '#ff9b42', '#ff647f'],
  ['#fff0b3', '#ffe066', '#4ef2d2', '#a8ffea'],
  ['#ffd9ec', '#ff8fb8', '#ffcf48', '#fff8d9'],
];

export function SparkleFireworksCanvas({ burstRequest, celebrating }: SparkleFireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const petalsRef = useRef<Petal[]>([]);
  const twinklesRef = useRef<Twinkle[]>([]);
  const lastBurstIdRef = useRef<number>(0);

  const spawnFirework = (cx: number, cy: number, count: number, paletteIdx?: number) => {
    const palette = FIREWORK_PALETTES[(paletteIdx ?? Math.floor(Math.random() * FIREWORK_PALETTES.length)) % FIREWORK_PALETTES.length];
    const particles = particlesRef.current;

    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
      const speed = 1.4 + Math.random() * 4.4;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 46 + Math.random() * 44,
        size: 1.6 + Math.random() * 2.8,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 1,
        gravity: 0.045,
        drag: 0.968,
        shape: i % 5 === 0 ? 'star' : i % 3 === 0 ? 'streak' : 'dot',
      });
    }
  };

  const spawnSparkles = (cx: number, cy: number, count: number, colorList = ['#fff6cc', '#ffd659', '#ff99b8']) => {
    const particles = particlesRef.current;
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.6 + Math.random() * 3.1;
      particles.push({
        x: cx + (Math.random() - 0.5) * 18,
        y: cy + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        life: 0,
        maxLife: 32 + Math.random() * 34,
        size: 2 + Math.random() * 4.5,
        color: colorList[Math.floor(Math.random() * colorList.length)],
        alpha: 1,
        gravity: 0.025,
        drag: 0.955,
        shape: Math.random() > 0.35 ? 'star' : 'dot',
      });
    }
  };

  useEffect(() => {
    if (!burstRequest || burstRequest.id === lastBurstIdRef.current) return;
    lastBurstIdRef.current = burstRequest.id;
    const w = window.innerWidth;
    const h = window.innerHeight;

    if (burstRequest.kind === 'celebration') {
      spawnFirework(w * 0.14, h * 0.18, 42, 0);
      spawnFirework(w * 0.86, h * 0.16, 44, 1);
      window.setTimeout(() => spawnFirework(w * 0.28, h * 0.25, 38, 2), 260);
      window.setTimeout(() => spawnFirework(w * 0.72, h * 0.28, 38, 0), 420);
      window.setTimeout(() => spawnFirework(w * 0.5, h * 0.14, 48, 0), 650);
      window.setTimeout(() => spawnFirework(w * 0.12, h * 0.78, 36, 2), 820);
      window.setTimeout(() => spawnFirework(w * 0.88, h * 0.76, 36, 1), 980);
    } else if (burstRequest.kind === 'crackers') {
      const x = burstRequest.x ?? w * 0.5;
      const y = burstRequest.y ?? h * 0.5;
      spawnSparkles(x, y, 28, ['#fff2b8', '#ff6454', '#ffd342']);
    } else if (burstRequest.kind === 'firework') {
      spawnFirework(burstRequest.x ?? w * 0.2, burstRequest.y ?? h * 0.2, 34);
    } else {
      spawnSparkles(burstRequest.x ?? w * 0.5, burstRequest.y ?? h * 0.5, 22);
    }
  }, [burstRequest]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Seed ambient falling petals (hoa dao pink + gold leaf)
    petalsRef.current = Array.from({ length: 24 }).map((_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: -0.25 + Math.random() * 0.6,
      vy: 0.35 + Math.random() * 0.55,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      w: 5 + Math.random() * 6,
      h: 3 + Math.random() * 3.5,
      color: i % 3 === 0 ? '#ffd86b' : i % 2 === 0 ? '#ff9ebb' : '#ffc2d6',
      alpha: 0.45 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }));

    // Seed ambient twinkling stars
    twinklesRef.current = Array.from({ length: 34 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 2.5 + Math.random() * 5.2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025,
      color: Math.random() > 0.25 ? '#fff3bd' : '#ffcf6e',
    }));

    // Initial corner firework glow on mount
    if (!prefersReduced) {
      spawnFirework(width * 0.14, height * 0.14, 24, 0);
      spawnFirework(width * 0.88, height * 0.16, 26, 2);
    }

    let pointerThrottle = 0;
    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const now = performance.now();
      if (now - pointerThrottle < 65) return;
      pointerThrottle = now;
      if (Math.random() > 0.35) {
        particlesRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.6,
          vy: -0.35 - Math.random() * 0.5,
          life: 0,
          maxLife: 28 + Math.random() * 18,
          size: 2.5 + Math.random() * 3.5,
          color: Math.random() > 0.4 ? '#ffe99e' : '#ffbdd3',
          alpha: 0.9,
          gravity: 0.01,
          drag: 0.96,
          shape: 'star',
        });
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Ambient corner firework bursts every few seconds
    const ambientTimer = window.setInterval(() => {
      if (prefersReduced || document.hidden) return;
      const spots = [
        { x: width * 0.11, y: height * 0.14 },
        { x: width * 0.9, y: height * 0.18 },
        { x: width * 0.07, y: height * 0.82 },
        { x: width * 0.92, y: height * 0.82 },
      ];
      const spot = spots[Math.floor(Math.random() * spots.length)];
      spawnFirework(spot.x, spot.y, 26);
    }, celebrating ? 1400 : 4200);

    const drawFourPointStar = (cx: number, cy: number, size: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(cx, cy - size);
      ctx.lineTo(cx + size * 0.25, cy - size * 0.25);
      ctx.lineTo(cx + size, cy);
      ctx.lineTo(cx + size * 0.25, cy + size * 0.25);
      ctx.lineTo(cx, cy + size);
      ctx.lineTo(cx - size * 0.25, cy + size * 0.25);
      ctx.lineTo(cx - size, cy);
      ctx.lineTo(cx - size * 0.25, cy - size * 0.25);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw ambient twinkling sparkles
      for (const tw of twinklesRef.current) {
        tw.phase += tw.speed;
        const a = 0.2 + ((Math.sin(tw.phase) + 1) / 2) * 0.65;
        drawFourPointStar(tw.x, tw.y, tw.size * (0.7 + a * 0.45), tw.color, a);
      }

      // Draw drifting blossom petals
      if (!prefersReduced) {
        for (const p of petalsRef.current) {
          p.phase += 0.025;
          p.x += p.vx + Math.sin(p.phase) * 0.35;
          p.y += p.vy;
          p.rot += p.vRot;
          if (p.y > height + 18) {
            p.y = -18;
            p.x = Math.random() * width;
          }
          if (p.x > width + 18) p.x = -18;
          if (p.x < -18) p.x = width + 18;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.w, p.h, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Update & draw firework / sparkle particles
      const alive: Particle[] = [];
      for (const pt of particlesRef.current) {
        pt.life += 1;
        if (pt.life >= pt.maxLife) continue;

        pt.vx *= pt.drag;
        pt.vy = pt.vy * pt.drag + pt.gravity;
        pt.x += pt.vx;
        pt.y += pt.vy;
        const progress = pt.life / pt.maxLife;
        const alpha = (1 - progress) * pt.alpha;

        if (pt.shape === 'star') {
          drawFourPointStar(pt.x, pt.y, pt.size * 1.45, pt.color, alpha);
        } else if (pt.shape === 'streak') {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = pt.color;
          ctx.lineWidth = Math.max(1, pt.size * 0.75);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(pt.x - pt.vx * 3.2, pt.y - pt.vy * 3.2);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        alive.push(pt);
      }
      particlesRef.current = alive;

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(ambientTimer);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [celebrating]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="sparkle-canvas"
      className="pointer-events-none fixed inset-0 z-20"
      aria-hidden="true"
    />
  );
}
