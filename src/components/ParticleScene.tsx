import React, { useEffect, useRef } from 'react';

interface Particle {
  angle: number;
  radius: number;
  speed: number;
  tiltX: number;
  tiltY: number;
  size: number;
  isGold: boolean;
  layer: number;
}

interface Props {
  progressRef: React.MutableRefObject<number>;
  velocityRef: React.MutableRefObject<number>;
  pulseRef: React.MutableRefObject<number>;
  paused: boolean;
  onReady?: () => void;
}

export const ParticleScene: React.FC<Props> = ({
  progressRef,
  velocityRef,
  pulseRef,
  paused,
  onReady,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const particles: Particle[] = [];
    const total = 360;

    for (let i = 0; i < total; i++) {
      const ring = i % 3;
      const baseRadius = ring === 0 ? 115 : ring === 1 ? 175 : 235;
      particles.push({
        angle: (i / total) * Math.PI * 2 + Math.random() * 0.5,
        radius: baseRadius + (Math.random() - 0.5) * 24,
        speed: (0.002 + Math.random() * 0.0028) * (ring === 1 ? -1 : 1),
        tiltX: ring === 0 ? 0.38 : ring === 1 ? -0.45 : 0.18,
        tiltY: ring === 0 ? 0.22 : ring === 1 ? 0.32 : -0.28,
        size: 0.9 + Math.random() * 1.8,
        isGold: Math.random() < 0.14,
        layer: ring,
      });
    }

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.tx = (e.clientX / window.innerWidth - 0.5) * 0.45;
      pointerRef.current.ty = (e.clientY / window.innerHeight - 0.5) * 0.45;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let raf = 0;
    let time = 0;
    let smoothProgress = progressRef.current;
    let smoothVelocity = 0;
    onReady?.();

    const render = () => {
      raf = requestAnimationFrame(render);
      if (!width || !height) return;

      if (!pausedRef.current) {
        time += 0.016;
      }

      const ptr = pointerRef.current;
      ptr.x += (ptr.tx - ptr.x) * 0.06;
      ptr.y += (ptr.ty - ptr.y) * 0.06;

      // Inertial smoothing on scroll progress & scroll velocity
      smoothProgress += (progressRef.current - smoothProgress) * 0.1;
      smoothVelocity += (velocityRef.current - smoothVelocity) * 0.12;
      velocityRef.current *= 0.9;

      const p = smoothProgress;
      const velBoost = Math.min(3.2, Math.abs(smoothVelocity) * 0.06);
      const pulseElapsed = (performance.now() - pulseRef.current) / 1000;
      const pulseWave =
        pulseElapsed >= 0 && pulseElapsed < 1.2
          ? Math.sin((pulseElapsed / 1.2) * Math.PI)
          : 0;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width >= 900 ? width * 0.68 : width * 0.5;
      const cy = height * 0.52;
      const scaleFactor = Math.min(width, height) / 680;
      const expand = 1 + p * 0.35 + pulseWave * 0.14 + velBoost * 0.03;

      // Orbital guide rings
      ctx.save();
      ctx.translate(cx, cy);
      [115, 175, 235].forEach((r, idx) => {
        ctx.beginPath();
        const rx = r * scaleFactor * expand;
        const ry = rx * (0.42 + Math.abs(Math.sin(p * 1.4 + idx)) * 0.25);
        ctx.ellipse(
          0,
          0,
          rx,
          ry,
          (idx === 1 ? -0.42 : 0.34) + ptr.x * 0.35 + p * 0.2,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle =
          idx === 0
            ? `rgba(226, 184, 115, ${0.18 + pulseWave * 0.25})`
            : `rgba(185, 205, 245, ${0.12 + pulseWave * 0.2})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });
      ctx.restore();

      // Core soft halo glow
      const glowRadius = 180 * scaleFactor * expand;
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, glowRadius);
      glow.addColorStop(0, `rgba(185, 205, 245, ${0.14 + pulseWave * 0.18})`);
      glow.addColorStop(0.5, 'rgba(185, 205, 245, 0.03)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // Projected 3D particles
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        if (!pausedRef.current) {
          pt.angle += pt.speed * (1 + pulseWave * 2.5 + velBoost * 1.8);
        }

        const r = pt.radius * scaleFactor * expand;
        const a = pt.angle + p * (pt.layer === 1 ? -1.1 : 1.1);

        const x0 = Math.cos(a) * r;
        const y0 = Math.sin(a) * r * 0.45;
        const z0 = Math.sin(a) * r * 0.6;

        const tiltA = pt.tiltX + ptr.y + p * 0.32;
        const tiltB = pt.tiltY + ptr.x;

        const y1 = y0 * Math.cos(tiltA) - z0 * Math.sin(tiltA);
        const z1 = y0 * Math.sin(tiltA) + z0 * Math.cos(tiltA);
        const x2 = x0 * Math.cos(tiltB) + z1 * Math.sin(tiltB);
        const z2 = -x0 * Math.sin(tiltB) + z1 * Math.cos(tiltB);

        const perspective = 650 / (650 + z2);
        const sx = cx + x2 * perspective;
        const sy = cy + y1 * perspective;

        const alpha = Math.min(1, Math.max(0.15, (perspective - 0.55) * 1.15 + pulseWave * 0.25));
        ctx.fillStyle = pt.isGold
          ? `rgba(226, 184, 115, ${alpha})`
          : `rgba(185, 205, 245, ${alpha})`;

        ctx.beginPath();
        ctx.arc(sx, sy, pt.size * perspective * (1 + pulseWave * 0.25), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = `rgba(233, 236, 241, ${0.55 + Math.sin(time * 2) * 0.2})`;
      ctx.beginPath();
      ctx.arc(cx, cy, 3 * scaleFactor, 0, Math.PI * 2);
      ctx.fill();
    };

    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [progressRef, velocityRef, pulseRef, onReady]);

  return <canvas ref={canvasRef} className="h-full w-full block will-change-transform" />;
};
