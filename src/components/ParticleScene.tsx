import React, { useEffect, useRef } from 'react';

interface NetworkNode {
  bx: number;
  by: number;
  bz: number;
  phaseX: number;
  phaseY: number;
  phaseZ: number;
  speed: number;
  radius: number;
  isHub: boolean;
  isGold: boolean;
  sx: number;
  sy: number;
  scale: number;
  depthAlpha: number;
  energy: number;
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
  const pointerRef = useRef({
    nx: 0,
    ny: 0,
    tnx: 0,
    tny: 0,
    clientX: -9999,
    clientY: -9999,
    active: false,
  });
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Distribute 96 nodes inside an organic 3D ellipsoidal network cluster
    const count = 96;
    const nodes: NetworkNode[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const phi = Math.acos(1 - 2 * t);
      const theta = goldenAngle * i;
      const radialShell = 0.48 + Math.random() * 0.58;
      const r = 215 * radialShell;

      const isHub = i % 9 === 0;
      nodes.push({
        bx: Math.sin(phi) * Math.cos(theta) * r * 1.12,
        by: Math.cos(phi) * r * 0.92,
        bz: Math.sin(phi) * Math.sin(theta) * r,
        phaseX: Math.random() * Math.PI * 2,
        phaseY: Math.random() * Math.PI * 2,
        phaseZ: Math.random() * Math.PI * 2,
        speed: 0.45 + Math.random() * 0.55,
        radius: isHub ? 3.2 : 1.3 + Math.random() * 1.4,
        isHub,
        isGold: isHub || Math.random() < 0.16,
        sx: 0,
        sy: 0,
        scale: 1,
        depthAlpha: 0.6,
        energy: 0,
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
      const rect = canvas.getBoundingClientRect();
      pointerRef.current.clientX = e.clientX - rect.left;
      pointerRef.current.clientY = e.clientY - rect.top;
      pointerRef.current.tnx = (e.clientX / window.innerWidth - 0.5) * 0.55;
      pointerRef.current.tny = (e.clientY / window.innerHeight - 0.5) * 0.55;
      pointerRef.current.active = true;
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.tnx = 0;
      pointerRef.current.tny = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);

    let raf = 0;
    let time = 0;
    let smoothProgress = progressRef.current;
    let smoothVelocity = 0;
    onReady?.();

    const render = () => {
      raf = requestAnimationFrame(render);
      if (!width || !height) return;

      const ptr = pointerRef.current;
      ptr.nx += (ptr.tnx - ptr.nx) * 0.06;
      ptr.ny += (ptr.tny - ptr.ny) * 0.06;

      smoothProgress += (progressRef.current - smoothProgress) * 0.1;
      smoothVelocity += (velocityRef.current - smoothVelocity) * 0.12;
      velocityRef.current *= 0.9;

      const p = smoothProgress;
      const velBoost = Math.min(2.5, Math.abs(smoothVelocity) * 0.05);

      if (!pausedRef.current) {
        time += 0.012 * (1 + velBoost * 0.9);
      }

      const pulseElapsed = (performance.now() - pulseRef.current) / 1000;
      const isPulsing = pulseElapsed >= 0 && pulseElapsed < 1.5;
      const pulseProgress = isPulsing ? pulseElapsed / 1.5 : 0;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Anchor center on the right half on desktop so Hero copy remains uncluttered
      const cx = width >= 900 ? width * 0.67 : width * 0.5;
      const cy = height * 0.5;
      const scaleFactor = Math.min(width, height) / 680;
      const expand = 1 + p * 0.36;

      // Subtle core ambient radial glow behind the network
      const coreGlow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 250 * scaleFactor * expand);
      coreGlow.addColorStop(0, 'rgba(185, 205, 245, 0.09)');
      coreGlow.addColorStop(0.55, 'rgba(185, 205, 245, 0.02)');
      coreGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, 250 * scaleFactor * expand, 0, Math.PI * 2);
      ctx.fill();

      // Rotation angles driven by steady orbit + pointer tilt + scroll depth
      const rotY = time * 0.24 + ptr.nx * 0.85 + p * 1.15;
      const rotX = 0.22 + ptr.ny * 0.75 + p * 0.35;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Project all nodes into 2D screen space
      for (let i = 0; i < count; i++) {
        const n = nodes[i];

        const driftX = Math.sin(time * n.speed + n.phaseX) * 14;
        const driftY = Math.cos(time * n.speed * 0.9 + n.phaseY) * 14;
        const driftZ = Math.sin(time * n.speed * 0.75 + n.phaseZ) * 14;

        const x0 = (n.bx + driftX) * scaleFactor * expand;
        const y0 = (n.by + driftY) * scaleFactor * expand;
        const z0 = (n.bz + driftZ) * scaleFactor * expand;

        // Rotate around Y then X
        const x1 = x0 * cosY + z0 * sinY;
        const z1 = -x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;

        const persp = 680 / (680 + z2);
        let sx = cx + x1 * persp;
        let sy = cy + y2 * persp;

        // Cursor magnetic attraction & highlight energy
        let hoverEnergy = 0;
        if (ptr.active) {
          const dx = ptr.clientX - sx;
          const dy = ptr.clientY - sy;
          const dist = Math.hypot(dx, dy);
          const attractRadius = 185 * scaleFactor;
          if (dist < attractRadius && dist > 1) {
            const pull = (1 - dist / attractRadius) * 0.14;
            sx += dx * pull;
            sy += dy * pull;
            hoverEnergy = 1 - dist / attractRadius;
          }
        }

        // Click shockwave highlight ring
        let pulseBoost = 0;
        if (isPulsing) {
          const waveR = pulseProgress * 320 * scaleFactor;
          const distFromCenter = Math.hypot(sx - cx, sy - cy);
          const waveBand = Math.max(0, 1 - Math.abs(distFromCenter - waveR) / (65 * scaleFactor));
          pulseBoost = waveBand * (1 - pulseProgress);
        }

        n.sx = sx;
        n.sy = sy;
        n.scale = persp;
        n.depthAlpha = Math.min(1, Math.max(0.18, (persp - 0.55) * 1.15));
        n.energy = Math.min(1, hoverEnergy * 0.9 + pulseBoost);
      }

      // Draw expanding click wave ring
      if (isPulsing) {
        const waveR = pulseProgress * 320 * scaleFactor;
        ctx.beginPath();
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(185, 205, 245, ${(1 - pulseProgress) * 0.35})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Draw network edges between nearby nodes
      const maxEdgeDist = 108 * scaleFactor * (1 + p * 0.18);
      const maxEdgeDistSq = maxEdgeDist * maxEdgeDist;

      ctx.lineWidth = 0.85;
      for (let i = 0; i < count; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < count; j++) {
          const b = nodes[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dSq = dx * dx + dy * dy;
          if (dSq > maxEdgeDistSq) continue;

          const distRatio = 1 - Math.sqrt(dSq) / maxEdgeDist;
          const energyBoost = Math.max(a.energy, b.energy);
          const alpha =
            distRatio * Math.min(a.depthAlpha, b.depthAlpha) * (0.28 + energyBoost * 0.55);

          if (alpha < 0.025) continue;

          ctx.strokeStyle =
            energyBoost > 0.35 && (a.isGold || b.isGold)
              ? `rgba(226, 184, 115, ${alpha})`
              : `rgba(185, 205, 245, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }

      // Draw interactive connection beams directly from cursor to closest nodes
      if (ptr.active) {
        const beamRadius = 175 * scaleFactor;
        for (let i = 0; i < count; i++) {
          const n = nodes[i];
          const dx = ptr.clientX - n.sx;
          const dy = ptr.clientY - n.sy;
          const dist = Math.hypot(dx, dy);
          if (dist < beamRadius) {
            const strength = 1 - dist / beamRadius;
            ctx.strokeStyle = n.isGold
              ? `rgba(226, 184, 115, ${strength * 0.55})`
              : `rgba(185, 205, 245, ${strength * 0.5})`;
            ctx.lineWidth = 0.75 + strength * 0.85;
            ctx.beginPath();
            ctx.moveTo(ptr.clientX, ptr.clientY);
            ctx.lineTo(n.sx, n.sy);
            ctx.stroke();
          }
        }
      }

      // Draw network nodes on top of edges
      for (let i = 0; i < count; i++) {
        const n = nodes[i];
        const alpha = Math.min(1, n.depthAlpha + n.energy * 0.45);
        const r = n.radius * n.scale * (1 + n.energy * 0.55);

        if (n.isHub || n.energy > 0.35) {
          ctx.fillStyle = n.isGold
            ? `rgba(226, 184, 115, ${alpha * 0.22})`
            : `rgba(185, 205, 245, ${alpha * 0.22})`;
          ctx.beginPath();
          ctx.arc(n.sx, n.sy, r * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = n.isGold
          ? `rgba(226, 184, 115, ${alpha})`
          : `rgba(185, 205, 245, ${alpha})`;
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [progressRef, velocityRef, pulseRef, onReady]);

  return <canvas ref={canvasRef} className="h-full w-full block will-change-transform" />;
};
