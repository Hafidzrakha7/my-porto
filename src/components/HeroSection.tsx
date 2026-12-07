import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { SplitText } from './Reveal';
import { ParticleScene } from './ParticleScene';

const HERO_STACK = ['React', 'TypeScript', 'Golang', 'Python', 'SQL', 'R'];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const windowFade = (v: number, inStart: number, inEnd: number, outStart: number, outEnd: number) =>
  Math.min(clamp01((v - inStart) / (inEnd - inStart)), 1 - clamp01((v - outStart) / (outEnd - outStart)));

export const HeroSection: React.FC = () => {
  const [isDesktopScene, setIsDesktopScene] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 768px) and (min-aspect-ratio: 5/4)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [sceneReady, setSceneReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const velocityRef = useRef(0);
  const pulseRef = useRef(-1e9);
  const beatsRef = useRef<(HTMLDivElement | null)[]>([]);
  const hintRef = useRef<HTMLParagraphElement>(null);

  const handleReady = useCallback(() => setSceneReady(true), []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px) and (min-aspect-ratio: 5/4)');
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setIsDesktopScene(mq.matches && !rm.matches);
    mq.addEventListener('change', update);
    rm.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      rm.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!isDesktopScene || !el) return;

    let heroTop = el.offsetTop;
    let heroHeight = el.offsetHeight;
    let winH = window.innerHeight || 1;
    let lastY = window.scrollY;
    let targetTotal = 0;
    let currentTotal = 0;
    let raf = 0;

    const measure = () => {
      heroTop = el.offsetTop;
      heroHeight = el.offsetHeight;
      winH = window.innerHeight || 1;
    };

    const computeTarget = () => {
      const y = window.scrollY;
      velocityRef.current = y - lastY;
      lastY = y;

      const top = heroTop - y;
      const scrollRange = heroHeight - winH;
      const p1 = scrollRange > 0 ? clamp01(-top / scrollRange) : 0;
      const p2 = clamp01((-top - scrollRange) / winH);
      targetTotal = p1 + p2;
      progressRef.current = targetTotal;
    };

    const tick = () => {
      const diff = targetTotal - currentTotal;
      if (Math.abs(diff) > 0.0004) {
        currentTotal += diff * 0.16;
      } else {
        currentTotal = targetTotal;
      }

      const opacities = [
        1 - clamp01((currentTotal - 0.08) / 0.14),
        windowFade(currentTotal, 0.24, 0.31, 0.48, 0.55),
        windowFade(currentTotal, 0.6, 0.67, 1.02, 1.2),
      ];

      for (let idx = 0; idx < beatsRef.current.length; idx++) {
        const beat = beatsRef.current[idx];
        if (!beat) continue;
        const op = opacities[idx];
        beat.style.opacity = String(op);
        beat.style.transform = `translate3d(0, ${(1 - op) * 24}px, 0)`;
        beat.style.visibility = op < 0.02 ? 'hidden' : 'visible';
      }

      if (hintRef.current) {
        hintRef.current.style.opacity = String(opacities[0]);
        hintRef.current.style.visibility = opacities[0] < 0.02 ? 'hidden' : 'visible';
      }

      if (Math.abs(diff) > 0.0004) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onScroll = () => {
      computeTarget();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onResize = () => {
      measure();
      computeTarget();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    measure();
    computeTarget();
    currentTotal = targetTotal;
    tick();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [isDesktopScene]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!isDesktopScene || !el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, [isDesktopScene]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    pulseRef.current = performance.now();
  };

  const primaryContent = (
    <>
      <p className="intro text-sm sm:text-base text-muted font-medium">
        Mahasiswa Teknik Informatika (Semester 5 menuju 6) • Universitas Pamulang
      </p>
      <h1
        id="hero-title"
        className="mt-3 font-display font-extrabold tracking-[-0.035em] leading-[0.95] text-[clamp(2.5rem,9vw,4.5rem)] lg:text-[clamp(3.3rem,5.4vw,5.1rem)] text-ink"
      >
        <SplitText text="Hafidz Muhammad Rakha Shidqi." delay={150} />
      </h1>
      <p
        className="intro mt-6 text-base sm:text-lg leading-relaxed text-ink/90 max-w-lg"
        style={{ '--d': '280ms' } as React.CSSProperties}
      >
        Saya mengembangkan aplikasi web dengan React dan TypeScript, memiliki dasar pengolahan data menggunakan Python, SQL, dan R, serta sedang memperdalam Golang untuk pengembangan backend.
      </p>
      <div
        className="intro mt-8 flex flex-wrap items-center gap-3"
        style={{ '--d': '420ms' } as React.CSSProperties}
      >
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center min-h-12 px-6 rounded-full bg-accent text-on-accent font-semibold transition-colors hover:bg-ink"
        >
          Kirim email
        </a>
        <a
          href="#projects"
          className="inline-flex items-center min-h-12 px-6 rounded-full border border-ink/25 bg-paper/60 text-ink font-semibold transition-colors hover:border-ink/60"
        >
          Lihat project
        </a>
      </div>
    </>
  );

  if (isDesktopScene) {
    return (
      <section ref={sectionRef} id="about" aria-labelledby="hero-title" className="relative h-[230svh]">
        <div
          className="sticky top-0 h-[100svh] min-h-[560px] overflow-hidden"
          onPointerDown={handlePointerDown}
        >
          {/* Interactive Orbital Particle Scene */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-1000 ${
              sceneReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <ParticleScene
              progressRef={progressRef}
              velocityRef={velocityRef}
              pulseRef={pulseRef}
              paused={paused || !inView}
              onReady={handleReady}
            />
          </div>

          {/* Soft Scrim for Crisp Text Contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-paper/95 via-paper/65 via-40% to-transparent to-75%"
          />

          {/* 3 Scroll Beats */}
          <div className="relative h-full max-w-page mx-auto px-4 sm:px-6 pointer-events-none">
            {/* Beat 1: Intro */}
            <div className="absolute inset-x-4 sm:inset-x-6 top-1/2 -translate-y-1/2 max-w-xl">
              <div
                ref={(el) => {
                  beatsRef.current[0] = el;
                }}
                className="pointer-events-auto will-change-[transform,opacity]"
              >
                {primaryContent}
              </div>
            </div>

            {/* Beat 2: Tech Stack Focus */}
            <div className="absolute inset-x-4 sm:inset-x-6 top-1/2 -translate-y-1/2 max-w-md">
              <div
                ref={(el) => {
                  beatsRef.current[1] = el;
                }}
                className="opacity-0 invisible will-change-[transform,opacity]"
              >
                <p className="text-sm font-semibold text-accent">Bidang Fokus</p>
                <h2 className="mt-2 font-display font-extrabold tracking-[-0.03em] leading-[1.02] text-[clamp(2.25rem,4.4vw,4rem)] text-ink">
                  Web, Data &amp; Backend
                </h2>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {HERO_STACK.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-ink/15 bg-paper/60 px-4 py-1.5 text-sm text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Beat 3: Transition Statement & Portrait Preview */}
            <div className="absolute inset-x-4 sm:inset-x-6 top-1/2 -translate-y-1/2 max-w-lg">
              <div
                ref={(el) => {
                  beatsRef.current[2] = el;
                }}
                className="pointer-events-auto opacity-0 invisible will-change-[transform,opacity]"
              >
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    className="w-14 h-14 rounded-full object-cover object-top border border-ink/25"
                  />
                  <div>
                    <p className="text-sm font-semibold text-accent">Semester 5 menuju 6 • Teknik Informatika</p>
                    <p className="text-xs text-muted">Universitas Pamulang</p>
                  </div>
                </div>
                <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[1.02] text-[clamp(2.1rem,4vw,3.5rem)] text-ink">
                  Pengembangan web, pengolahan data, hingga sistem backend.
                </h2>
                <p className="mt-5 text-ink/85 leading-relaxed">
                  Dari pengalaman kerja data di instansi dan proyek perkuliahan, saya telah membangun beberapa aplikasi web nyata seperti Nasi Darurat, Pawpie, dan FindIt.
                </p>
                <a
                  href="#projects"
                  className="mt-7 inline-flex items-center min-h-12 px-6 rounded-full bg-accent text-on-accent font-semibold transition-colors hover:bg-ink"
                >
                  Lihat project
                </a>
              </div>
            </div>

            {/* Scroll Hint */}
            <p
              ref={hintRef}
              className="absolute bottom-6 left-4 right-40 sm:left-6 sm:right-auto text-sm text-muted"
            >
              Scroll ke bawah untuk melihat lebih lanjut.
            </p>
          </div>

          {/* Pause / Play Animation Button */}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="absolute z-20 bottom-4 right-4 sm:bottom-6 sm:right-6 min-h-11 px-4 rounded-full border border-ink/20 bg-paper/70 text-sm text-ink/80 hover:text-ink transition-colors cursor-pointer"
          >
            {paused ? 'Putar animasi' : 'Jeda animasi'}
          </button>
        </div>
      </section>
    );
  }

  // Mobile / Reduced-motion Fallback with Hafidz Portrait
  return (
    <section id="about" aria-labelledby="hero-title" className="relative overflow-hidden min-h-[90svh] flex items-center">
      <div className="relative z-10 max-w-page w-full mx-auto px-4 sm:px-6 pt-28 pb-16 grid gap-10 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7 max-w-xl">{primaryContent}</div>
        <div className="md:col-span-5 flex justify-center md:justify-end">
          <div className="w-[min(75vw,20rem)] aspect-[3/4] rounded-3xl overflow-hidden border border-ink/15 shadow-2xl">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
