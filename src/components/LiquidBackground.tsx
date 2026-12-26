import { useEffect, useId, useRef } from 'react';

interface LiquidBackgroundProps {
  className?: string;
  intensity?: 'hero' | 'section' | 'subtle';
  interactive?: boolean;
}

interface EmberParticle {
  x: number;
  y: number;
  radius: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
}

/**
 * Renders flowing, organic red-orange liquid waves with subtle mouse-responsive
 * ripples and rising golden ember particles on a high-DPI HTML5 Canvas.
 */
export function LiquidBackground({
  className = '',
  intensity = 'hero',
  interactive = true,
}: LiquidBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: 0.5,
      y: 0.5,
      targetX: 0.5,
      targetY: 0.5,
      active: false,
    };

    const particleCount = intensity === 'hero' ? 30 : intensity === 'section' ? 18 : 10;
    const particles: EmberParticle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: 1 + Math.random() * 2.2,
      vy: 0.00025 + Math.random() * 0.00065,
      vx: (Math.random() - 0.5) * 0.00025,
      alpha: 0.25 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(rect?.width || window.innerWidth, 1);
      height = Math.max(rect?.height || window.innerHeight, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = (e.clientX - rect.left) / Math.max(rect.width, 1);
      pointer.targetY = (e.clientY - rect.top) / Math.max(rect.height, 1);
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.targetX = 0.5;
      pointer.targetY = 0.5;
    };

    if (interactive) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave);
    }

    const opacityScale = intensity === 'hero' ? 1 : intensity === 'section' ? 0.72 : 0.4;

    const drawLiquidWave = (
      time: number,
      baseYRatio: number,
      amplitude: number,
      frequency: number,
      speed: number,
      phaseShift: number,
      stops: Array<[number, string]>,
      direction: 'bottom' | 'center' = 'bottom'
    ) => {
      const baseY = height * baseYRatio;
      const step = Math.max(24, width / 28);

      ctx.beginPath();
      ctx.moveTo(0, direction === 'bottom' ? height : baseY);

      const points: Array<{ x: number; y: number }> = [];
      for (let x = 0; x <= width + step; x += step) {
        const nx = x / width;
        const distToCursor = Math.abs(nx - pointer.x);
        const cursorRipple =
          interactive && !prefersReducedMotion
            ? Math.exp(-distToCursor * distToCursor * 18) *
              (pointer.y - baseYRatio) *
              (intensity === 'hero' ? 95 : 50)
            : 0;

        const wave1 = Math.sin(nx * Math.PI * frequency + time * speed + phaseShift) * amplitude;
        const wave2 =
          Math.cos(nx * Math.PI * (frequency * 0.6) - time * (speed * 0.75) + phaseShift * 1.4) *
          (amplitude * 0.52);
        const y = baseY + wave1 + wave2 + cursorRipple;
        points.push({ x, y });
      }

      if (points.length > 0) {
        ctx.lineTo(points[0].x, points[0].y);
        for (let i = 0; i < points.length - 1; i++) {
          const midX = (points[i].x + points[i + 1].x) * 0.5;
          const midY = (points[i].y + points[i + 1].y) * 0.5;
          ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
        }
        const last = points[points.length - 1];
        ctx.lineTo(last.x, last.y);
      }

      if (direction === 'bottom') {
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
      } else {
        ctx.lineTo(width, height * 0.96);
        ctx.lineTo(0, height * 0.96);
      }
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, baseY - amplitude * 2, width, height);
      for (const [offset, color] of stops) {
        grad.addColorStop(offset, color);
      }
      ctx.fillStyle = grad;
      ctx.fill();

      // Subtle glowing liquid crest line
      ctx.save();
      ctx.beginPath();
      if (points.length > 0) {
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 0; i < points.length - 1; i++) {
          const midX = (points[i].x + points[i + 1].x) * 0.5;
          const midY = (points[i].y + points[i + 1].y) * 0.5;
          ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
        }
      }
      ctx.strokeStyle = `rgba(229, 169, 60, ${0.14 * opacityScale})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.restore();
    };

    const drawFrame = (now: number) => {
      const time = prefersReducedMotion ? 1.4 : now * 0.001;

      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      ctx.clearRect(0, 0, width, height);

      // Ambient cursor-tracking liquid glow
      const gx = width * pointer.x;
      const gy = height * pointer.y;
      const glowRadius = Math.max(width, height) * (intensity === 'hero' ? 0.42 : 0.34);
      const radial = ctx.createRadialGradient(gx, gy, 0, gx, gy, glowRadius);
      radial.addColorStop(0, `rgba(234, 88, 12, ${0.22 * opacityScale})`);
      radial.addColorStop(0.42, `rgba(217, 43, 17, ${0.1 * opacityScale})`);
      radial.addColorStop(1, 'rgba(9, 7, 7, 0)');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // Flowing back crimson wave
      drawLiquidWave(
        time,
        intensity === 'hero' ? 0.68 : 0.58,
        intensity === 'hero' ? 42 : 28,
        2.3,
        0.55,
        0,
        [
          [0, `rgba(153, 27, 27, ${0.34 * opacityScale})`],
          [0.5, `rgba(217, 43, 17, ${0.2 * opacityScale})`],
          [1, `rgba(19, 15, 14, ${0.42 * opacityScale})`],
        ]
      );

      // Flowing mid burnt-orange molten wave
      drawLiquidWave(
        time,
        intensity === 'hero' ? 0.77 : 0.7,
        intensity === 'hero' ? 36 : 24,
        2.9,
        -0.46,
        2.1,
        [
          [0, `rgba(234, 88, 12, ${0.24 * opacityScale})`],
          [0.55, `rgba(217, 43, 17, ${0.28 * opacityScale})`],
          [1, `rgba(9, 7, 7, ${0.72 * opacityScale})`],
        ]
      );

      // Flowing foreground obsidian-ember glaze wave
      drawLiquidWave(
        time,
        intensity === 'hero' ? 0.87 : 0.83,
        intensity === 'hero' ? 26 : 18,
        3.4,
        0.68,
        4.2,
        [
          [0, `rgba(229, 169, 60, ${0.09 * opacityScale})`],
          [0.45, `rgba(153, 27, 27, ${0.24 * opacityScale})`],
          [1, `rgba(9, 7, 7, 0.94)`],
        ]
      );

      // Rising warm ember droplets
      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.y -= p.vy;
          p.x += p.vx + Math.sin(time * 1.1 + p.phase) * 0.00018;
          if (p.y < -0.05) {
            p.y = 1.05;
            p.x = Math.random();
          }
          if (p.x < 0) p.x = 1;
          if (p.x > 1) p.x = 0;
        }

        const flicker = 0.7 + 0.3 * Math.sin(time * 2.5 + p.phase);
        const px = p.x * width;
        const py = p.y * height;

        const emberGrad = ctx.createRadialGradient(px, py, 0, px, py, p.radius * 3.8);
        emberGrad.addColorStop(0, `rgba(245, 190, 95, ${p.alpha * flicker * opacityScale})`);
        emberGrad.addColorStop(0.45, `rgba(234, 88, 12, ${p.alpha * 0.48 * flicker * opacityScale})`);
        emberGrad.addColorStop(1, 'rgba(217, 43, 17, 0)');

        ctx.beginPath();
        ctx.arc(px, py, p.radius * 3.8, 0, Math.PI * 2);
        ctx.fillStyle = emberGrad;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    animationId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      if (interactive) {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, [intensity, interactive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}

interface LiquidSectionWaveProps {
  topColor?: string;
  bottomColor?: string;
  accentOpacity?: number;
  flip?: boolean;
}

/**
 * Smooth organic fluid wave divider transitioning between page sections.
 */
export function LiquidSectionWave({
  topColor = '#090707',
  bottomColor = '#130f0e',
  accentOpacity = 0.32,
  flip = false,
}: LiquidSectionWaveProps) {
  const gradientId = useId();
  return (
    <div
      aria-hidden="true"
      className={`relative -my-px w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''}`}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="animate-wave-flow block h-14 w-[105%] max-w-none sm:h-20 lg:h-24"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#991B1B" stopOpacity={accentOpacity} />
            <stop offset="48%" stopColor="#EA580C" stopOpacity={accentOpacity * 1.15} />
            <stop offset="82%" stopColor="#E5A93C" stopOpacity={accentOpacity * 0.85} />
            <stop offset="100%" stopColor="#D92B11" stopOpacity={accentOpacity} />
          </linearGradient>
        </defs>
        <path
          d="M0,48 C220,104 420,12 690,56 C960,100 1180,22 1440,66 L1440,120 L0,120 Z"
          fill={`url(#${gradientId})`}
        />
        <path
          d="M0,74 C280,28 520,108 820,64 C1120,20 1290,92 1440,72 L1440,120 L0,120 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}

/**
 * Shared hidden SVG filter definitions for organic gooey liquid ambient blobs.
 */
export function GooeyLiquidFilter() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
      <defs>
        <filter id="spicy-liquid-goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
  );
}
