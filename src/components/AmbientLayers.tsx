import React, { useEffect, useRef, useState } from 'react';

const TILE_SIZE = 512;
const LAYERS = [
  { stars: 26, size: [0.6, 1.1], alpha: 0.45, speed: 0.04 },
  { stars: 14, size: [1, 1.6], alpha: 0.65, speed: 0.1 },
  { stars: 6, size: [1.4, 2.2], alpha: 0.85, speed: 0.2 },
];

function generateStarTile(layer: (typeof LAYERS)[number]): string {
  const canvas = document.createElement('canvas');
  canvas.width = TILE_SIZE;
  canvas.height = TILE_SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  for (let i = 0; i < layer.stars; i++) {
    const r = layer.size[0] + Math.random() * (layer.size[1] - layer.size[0]);
    ctx.globalAlpha = layer.alpha * (0.6 + Math.random() * 0.4);
    ctx.fillStyle = Math.random() < 0.08 ? '#e2b873' : '#b9cdf5';
    ctx.beginPath();
    ctx.arc(Math.random() * TILE_SIZE, Math.random() * TILE_SIZE, r, 0, Math.PI * 2);
    ctx.fill();
  }
  return canvas.toDataURL();
}

export const Starfield: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [tiles, setTiles] = useState<string[]>([]);
  const [shootingKey, setShootingKey] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const raf = requestAnimationFrame(() => setTiles(LAYERS.map(generateStarTile)));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!tiles.length) return;
    let raf = 0;
    let heroBottomOffset = 0;
    let viewportH = window.innerHeight || 1;

    const measure = () => {
      viewportH = window.innerHeight || 1;
      const hero = document.getElementById('about');
      heroBottomOffset = hero ? hero.offsetTop + hero.offsetHeight : viewportH;
    };

    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        for (let i = 0; i < layerRefs.current.length; i++) {
          const el = layerRefs.current[i];
          if (el) {
            el.style.transform = `translate3d(0, ${-((y * LAYERS[i].speed) % TILE_SIZE)}px, 0)`;
          }
        }
        if (containerRef.current) {
          const bottom = heroBottomOffset - y;
          const opacity = Math.min(1, Math.max(0, 1.15 - bottom / viewportH));
          containerRef.current.style.opacity = String(opacity);
        }
      });
    };

    const onResize = () => {
      measure();
      update();
    };

    measure();
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', onResize);

    let timer = 0;
    const scheduleStar = () => {
      timer = window.setTimeout(() => {
        if (!document.hidden) setShootingKey((k) => k + 1);
        scheduleStar();
      }, 7000 + Math.random() * 6000);
    };
    scheduleStar();

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', onResize);
    };
  }, [tiles]);

  if (!tiles.length) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-0 will-change-[opacity]"
    >
      {tiles.map((tile, idx) => (
        <div
          key={idx}
          ref={(el) => {
            layerRefs.current[idx] = el;
          }}
          className={`absolute inset-x-0 top-0 will-change-transform ${
            idx > 0 ? `star-twinkle-${idx}` : ''
          }`}
          style={{
            height: `calc(100% + ${TILE_SIZE}px)`,
            backgroundImage: `url(${tile})`,
            backgroundSize: `${TILE_SIZE}px ${TILE_SIZE}px`,
          }}
        />
      ))}
      {shootingKey > 0 && (
        <span
          key={shootingKey}
          className="shooting-star"
          style={{
            top: `${8 + ((shootingKey * 37) % 30)}%`,
            left: `${45 + ((shootingKey * 53) % 45)}%`,
          }}
        />
      )}
    </div>
  );
};

export const LampLight: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${e.clientX - 520}px, ${e.clientY - 520}px, 0)`;
        el.style.opacity = '1';
      });
    };
    const onLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="lamp-light pointer-events-none fixed left-0 top-0 z-0 h-[1040px] w-[1040px] opacity-0 transition-opacity duration-700 will-change-transform"
    />
  );
};
