import React, { useEffect, useRef, useState } from 'react';
import { EXPERIENCE_DATA, EXPERIENCE_INTRO } from '../data/portfolioData';
import { Reveal, SectionLayout } from './Reveal';

export const ExperienceSection: React.FC = () => {
  const listRef = useRef<HTMLOListElement>(null);
  const progressLineRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeMarkers, setActiveMarkers] = useState<boolean[]>(() =>
    EXPERIENCE_DATA.map(() => false)
  );

  useEffect(() => {
    let raf = 0;

    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const listEl = listRef.current;
        if (!listEl) return;

        const rect = listEl.getBoundingClientRect();
        const triggerY = window.innerHeight * 0.55;
        const progress =
          rect.height > 0 ? Math.min(1, Math.max(0, (triggerY - rect.top) / rect.height)) : 0;

        if (progressLineRef.current) {
          progressLineRef.current.style.transform = `scaleY(${progress})`;
        }

        const nextMarkers = EXPERIENCE_DATA.map((_, idx) => {
          const itemEl = itemRefs.current[idx];
          if (!itemEl) return false;
          return itemEl.getBoundingClientRect().top <= triggerY;
        });

        setActiveMarkers((prev) =>
          prev.length === nextMarkers.length && prev.every((v, i) => v === nextMarkers[i])
            ? prev
            : nextMarkers
        );
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <SectionLayout
      id="experience"
      title="Pengalaman"
      intro={EXPERIENCE_INTRO}
      className="py-16 sm:py-24"
    >
      <ol ref={listRef} className="relative pl-8 sm:pl-12 space-y-14">
        {/* Background vertical timeline line */}
        <span
          aria-hidden="true"
          className="absolute left-[7px] top-2 bottom-2 w-px bg-ink/10"
        />
        {/* Scroll-driven active accent timeline line */}
        <span
          ref={progressLineRef}
          aria-hidden="true"
          className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-accent/60 will-change-transform"
          style={{ transform: 'scaleY(0)' }}
        />

        {EXPERIENCE_DATA.map((exp, idx) => {
          const isLit = activeMarkers[idx];
          return (
            <li
              key={exp.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="relative"
            >
              {/* Timeline marker dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-8 sm:-left-12 top-1.5 h-[15px] w-[15px] rounded-full border-2 transition-colors duration-500 ${
                  isLit ? 'border-accent bg-accent' : 'border-ink/25 bg-paper'
                }`}
              />
              {isLit && (
                <span
                  aria-hidden="true"
                  className="marker-ring absolute -left-8 sm:-left-12 top-1.5 h-[15px] w-[15px] rounded-full border border-accent"
                />
              )}

              <Reveal>
                <p className="text-sm text-muted tabular">
                  {exp.period}
                  {exp.current && (
                    <span className="ml-3 text-accent font-semibold">Posisi saat ini</span>
                  )}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                  {exp.title}
                </h3>
                <p className="mt-1 text-muted">{exp.company}</p>
              </Reveal>

              {exp.summary && (
                <Reveal delay={80}>
                  <p className="mt-5 leading-relaxed text-ink/90">{exp.summary}</p>
                </Reveal>
              )}

              {exp.points && exp.points.length > 0 && (
                <ul className="mt-4 space-y-2.5 leading-relaxed text-ink/90">
                  {exp.points.map((point, pIdx) => (
                    <Reveal
                      key={pIdx}
                      as="li"
                      delay={120 + pIdx * 80}
                      className="flex gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.7em] h-px w-3 shrink-0 bg-ink/40"
                      />
                      <span>{point}</span>
                    </Reveal>
                  ))}
                </ul>
              )}

              {exp.products && exp.products.length > 0 && (
                <div className="mt-8 grid gap-5">
                  {exp.products.map((prod, prodIdx) => (
                    <Reveal
                      key={prod.name}
                      from="right"
                      delay={prodIdx * 140}
                      className="rounded-2xl border border-ink/10 bg-ink/[0.025] p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h4 className="text-lg font-bold text-accent">{prod.name}</h4>
                        <p className="text-sm text-muted tabular">{prod.period}</p>
                      </div>
                      <dl className="mt-4 space-y-4">
                        {prod.work.map((w) => (
                          <div
                            key={w.area}
                            className="grid gap-1 lg:grid-cols-[12rem_1fr] lg:gap-6"
                          >
                            <dt className="text-sm font-semibold text-ink">{w.area}</dt>
                            <dd className="text-sm text-muted leading-relaxed">{w.detail}</dd>
                          </div>
                        ))}
                      </dl>
                    </Reveal>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </SectionLayout>
  );
};
