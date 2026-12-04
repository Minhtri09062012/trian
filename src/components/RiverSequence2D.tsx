import { useEffect, useRef, useState } from 'react';

export type RiverPhase = 'river' | 'tracking' | 'burst';

interface RiverSequence2DProps {
  onComplete: () => void;
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
}

interface BurstSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

const RIVER_DURATION = 1.8;
const TRACK_DURATION = 3.0;
const BURST_DURATION = 0.95;

export function RiverSequence2D({ onComplete }: RiverSequence2DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [renderState, setRenderState] = useState({
    boatX: 0.28,
    boatBob: 0,
    oarAngle: 0,
    cameraPanY: 0,
    textOpacity: 0,
    textLift: 0,
    riverOpacity: 1,
  });

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const startTime = performance.now();
    let lastTime = startTime;
    let burstTriggered = false;
    let completed = false;

    const stars = Array.from({ length: 65 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.65,
      r: 0.7 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
    }));

    const fireflies: Firefly[] = Array.from({ length: 34 }, () => ({
      x: 0.15 + Math.random() * 0.7,
      y: 0.35 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.02,
      vy: -(0.025 + Math.random() * 0.04),
      r: 1.8 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
    }));

    const sparks: BurstSpark[] = [];
    const sparkColors = ['#fff6dc', '#ffd273', '#f97316', '#f2b749'];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    };

    const spawnBurst = (cx: number, cy: number) => {
      for (let i = 0; i < 150; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 110 + Math.random() * 440;
        sparks.push({
          x: cx + (Math.random() - 0.5) * 80,
          y: cy + (Math.random() - 0.5) * 24,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed * 0.85,
          size: 2.2 + Math.random() * 4.8,
          color: sparkColors[i % sparkColors.length],
          life: 0,
          maxLife: 0.55 + Math.random() * 0.45,
        });
      }
    };

    const tick = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;

      let phase: RiverPhase = 'river';
      if (elapsed >= RIVER_DURATION + TRACK_DURATION) {
        phase = 'burst';
      } else if (elapsed >= RIVER_DURATION) {
        phase = 'tracking';
      }

      const trackProgress =
        phase === 'river'
          ? 0
          : phase === 'tracking'
            ? smoothstep(0, TRACK_DURATION, elapsed - RIVER_DURATION)
            : 1;

      const burstProgress =
        phase === 'burst'
          ? Math.min(1, (elapsed - RIVER_DURATION - TRACK_DURATION) / BURST_DURATION)
          : 0;

      const cameraPanY = trackProgress * (h * 0.34);
      const riverY = h * 0.62 + cameraPanY;

      const boatProgress = Math.min(1, elapsed / (RIVER_DURATION + TRACK_DURATION));
      const boatX = 0.28 + boatProgress * 0.36;
      const boatBob = Math.sin(elapsed * 2.5) * 4;
      const oarAngle = Math.sin(elapsed * 3.1) * 18;

      const textOpacity =
        phase === 'river'
          ? 0
          : phase === 'tracking'
            ? smoothstep(0, 0.22, trackProgress)
            : Math.max(0, 1 - burstProgress * 4.5);

      const textLift = trackProgress;
      const riverOpacity = phase === 'burst' ? Math.max(0, 1 - burstProgress * 1.4) : 1;

      if (phase === 'burst' && !burstTriggered) {
        burstTriggered = true;
        spawnBurst(w * 0.5, h * 0.44);
      }

      ctx.clearRect(0, 0, w, h);

      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, '#071118');
      skyGrad.addColorStop(0.55, '#0f2632');
      skyGrad.addColorStop(1, '#163c4b');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      for (const s of stars) {
        const twinkle = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * 2.1 + s.phase));
        const sy = s.y * h + cameraPanY * 0.25;
        ctx.fillStyle = `rgba(246, 232, 195, ${twinkle * 0.85})`;
        ctx.beginPath();
        ctx.arc(s.x * w, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const moonX = w * 0.78;
      const moonY = h * 0.18 + cameraPanY * 0.35;
      const moonGlow = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 130);
      moonGlow.addColorStop(0, 'rgba(255, 240, 200, 0.32)');
      moonGlow.addColorStop(0.45, 'rgba(232, 188, 106, 0.1)');
      moonGlow.addColorStop(1, 'rgba(15, 38, 50, 0)');
      ctx.fillStyle = moonGlow;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 130, 0, Math.PI * 2);
      ctx.fill();

      if (riverOpacity > 0.01) {
        ctx.save();
        ctx.globalAlpha = riverOpacity;

        ctx.fillStyle = '#0c202a';
        ctx.beginPath();
        ctx.moveTo(0, riverY);
        ctx.quadraticCurveTo(w * 0.22, riverY - 46, w * 0.48, riverY - 14);
        ctx.quadraticCurveTo(w * 0.75, riverY - 58, w, riverY - 12);
        ctx.lineTo(w, riverY + 10);
        ctx.lineTo(0, riverY + 10);
        ctx.closePath();
        ctx.fill();

        const waterGrad = ctx.createLinearGradient(0, riverY, 0, h + 120);
        waterGrad.addColorStop(0, '#174859');
        waterGrad.addColorStop(0.35, '#103544');
        waterGrad.addColorStop(1, '#081b24');
        ctx.fillStyle = waterGrad;
        ctx.fillRect(0, riverY, w, h - riverY + 140);

        const lanternScreenX = w * boatX + 68;
        const reflGrad = ctx.createRadialGradient(
          lanternScreenX,
          riverY + 28,
          6,
          lanternScreenX,
          riverY + 55,
          170,
        );
        reflGrad.addColorStop(0, 'rgba(255, 198, 92, 0.42)');
        reflGrad.addColorStop(0.5, 'rgba(249, 148, 56, 0.16)');
        reflGrad.addColorStop(1, 'rgba(16, 53, 68, 0)');
        ctx.fillStyle = reflGrad;
        ctx.fillRect(0, riverY, w, h - riverY + 100);

        for (let row = 0; row < 7; row++) {
          const yBase = riverY + 14 + row * 34;
          ctx.strokeStyle =
            row % 2 === 0 ? 'rgba(182, 232, 245, 0.16)' : 'rgba(244, 200, 118, 0.14)';
          ctx.lineWidth = row % 2 === 0 ? 1.5 : 1.2;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 28) {
            const wave =
              Math.sin(x * 0.015 + elapsed * (1.5 + row * 0.15) + row) * 4.5 +
              Math.cos(x * 0.008 - elapsed * 1.1) * 2.5;
            if (x === 0) ctx.moveTo(x, yBase + wave);
            else ctx.lineTo(x, yBase + wave);
          }
          ctx.stroke();
        }

        ctx.restore();
      }

      if (phase === 'tracking' || phase === 'burst') {
        const ffAlpha = phase === 'tracking' ? textOpacity : Math.max(0, 1 - burstProgress * 2.5);
        for (const f of fireflies) {
          f.y += f.vy * dt;
          f.x += Math.sin(elapsed * 1.5 + f.phase) * 0.0005;
          if (f.y < 0.05) f.y = 0.85;
          const glow = (0.5 + 0.5 * Math.sin(elapsed * 4 + f.phase)) * ffAlpha;
          ctx.fillStyle = `rgba(255, 218, 128, ${glow})`;
          ctx.beginPath();
          ctx.arc(f.x * w, f.y * h, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (phase === 'burst') {
        for (const sp of sparks) {
          sp.life += dt;
          if (sp.life >= sp.maxLife) continue;
          sp.vx *= 1 - dt * 1.9;
          sp.vy *= 1 - dt * 1.9;
          sp.vy += dt * 95;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          const alpha = 1 - sp.life / sp.maxLife;
          ctx.globalAlpha = alpha;
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * (0.4 + alpha * 0.6), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (burstProgress < 0.55) {
          const flashAlpha = (1 - burstProgress / 0.55) * 0.45;
          const flash = ctx.createRadialGradient(w * 0.5, h * 0.46, 10, w * 0.5, h * 0.46, w * 0.42);
          flash.addColorStop(0, `rgba(255, 240, 196, ${flashAlpha})`);
          flash.addColorStop(1, 'rgba(255, 190, 90, 0)');
          ctx.fillStyle = flash;
          ctx.fillRect(0, 0, w, h);
        }
      }

      setRenderState({
        boatX,
        boatBob,
        oarAngle,
        cameraPanY,
        textOpacity,
        textLift,
        riverOpacity,
      });

      if (elapsed >= RIVER_DURATION + TRACK_DURATION + BURST_DURATION) {
        if (!completed) {
          completed = true;
          onCompleteRef.current();
        }
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const textTranslateY = 140 - renderState.textLift * 175;

  return (
    <div className="relative h-full w-full overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      <div
        className="pointer-events-none absolute inset-x-0 flex justify-start"
        style={{
          top: `calc(62% + ${renderState.cameraPanY}px - 86px)`,
          opacity: renderState.riverOpacity,
          transform: `translate3d(calc(${renderState.boatX * 100}vw - 110px), ${renderState.boatBob}px, 0)`,
        }}
      >
        <svg
          viewBox="0 0 240 130"
          className="h-28 w-52 sm:h-32 sm:w-60 drop-shadow-[0_8px_18px_rgba(0,0,0,0.5)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line x1="186" y1="74" x2="198" y2="42" stroke="#5a3921" strokeWidth="3" strokeLinecap="round" />
          <line x1="198" y1="42" x2="210" y2="48" stroke="#5a3921" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="210" cy="58" r="18" fill="#ffb84d" opacity="0.24" />
          <ellipse cx="210" cy="58" rx="7" ry="9" fill="#ffe18c" stroke="#d97706" strokeWidth="1.5" />

          <path d="M78 78C79 60 88 50 98 50C108 50 115 62 116 79H78Z" fill="#1e4959" />
          <circle cx="98" cy="42" r="7.5" fill="#e2b48b" />
          <path d="M76 42L99 24L121 43C107 46 89 46 76 42Z" fill="#e5c57a" stroke="#a67c2e" strokeWidth="1.2" />

          <g
            style={{
              transformOrigin: '108px 64px',
              transform: `rotate(${renderState.oarAngle}deg)`,
            }}
          >
            <line x1="92" y1="54" x2="146" y2="112" stroke="#c89d54" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M140 105L154 118L148 123L135 110Z" fill="#7c4f2b" />
          </g>

          <path
            d="M24 72C46 96 168 98 202 68C194 88 172 104 114 104C58 104 34 90 24 72Z"
            fill="#694024"
            stroke="#3f2412"
            strokeWidth="1.8"
          />
          <path d="M36 78C78 88 148 88 190 74" stroke="#8f5c38" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 top-[44%] flex flex-col items-center px-6 text-center"
        style={{
          opacity: renderState.textOpacity,
          transform: `translate3d(0, ${textTranslateY}px, 0) scale(${0.92 + renderState.textLift * 0.1})`,
        }}
      >
        <p
          className="font-display max-w-3xl text-3xl font-bold leading-snug tracking-wide text-[#fff4d2] sm:text-5xl"
          style={{
            textShadow: '0 4px 28px rgba(249, 178, 72, 0.55), 0 2px 10px rgba(0,0,0,0.65)',
            textWrap: 'balance',
          }}
        >
          Mời các thầy/cô chụp kỉ yếu cùng 9A2 chúng em
        </p>
        <div className="mt-3 h-px w-48 bg-gradient-to-r from-transparent via-[#e8c476] to-transparent opacity-80" />
      </div>
    </div>
  );
}
