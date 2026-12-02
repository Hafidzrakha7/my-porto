import React, { useEffect, useRef, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useInViewOnce<T extends HTMLElement = HTMLDivElement>(): [
  React.RefObject<T | null>,
  boolean
] {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(prefersReducedMotion);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shown]);

  return [ref, shown];
}

interface SplitTextProps {
  text: string;
  delay?: number;
}

export const SplitText: React.FC<SplitTextProps> = ({ text, delay = 0 }) => {
  const [ref, shown] = useInViewOnce<HTMLSpanElement>();
  const words = text.split(' ');

  return (
    <span ref={ref} className={`split ${shown ? 'is-shown' : ''}`}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="split-word">
            <span style={{ '--d': `${delay + idx * 90}ms` } as React.CSSProperties}>
              {word}
            </span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </span>
  );
};

interface RevealProps {
  as?: 'div' | 'li' | 'article' | 'p';
  delay?: number;
  from?: 'up' | 'left' | 'right';
  className?: string;
  children: React.ReactNode;
}

export const Reveal: React.FC<RevealProps> = ({
  as = 'div',
  delay = 0,
  from = 'up',
  className = '',
  children,
}) => {
  const [ref, shown] = useInViewOnce<HTMLElement>();
  const Tag = as as React.ElementType;
  const dirClass = from !== 'up' ? `reveal-${from}` : '';

  return (
    <Tag
      ref={ref}
      className={`reveal ${dirClass} ${shown ? 'is-shown' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
};

interface SectionLayoutProps {
  id: string;
  title: string;
  intro?: React.ReactNode;
  stacked?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const SectionLayout: React.FC<SectionLayoutProps> = ({
  id,
  title,
  intro,
  stacked = false,
  className = '',
  children,
}) => {
  const titleId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={titleId} className={className}>
      <div className="horizon mb-14 sm:mb-20" aria-hidden="true" />
      <div className={stacked ? '' : 'grid gap-8 lg:grid-cols-12 lg:gap-10'}>
        <header
          className={
            stacked
              ? 'mb-10 sm:mb-14 grid gap-4 lg:grid-cols-12 lg:gap-10 lg:items-end'
              : 'lg:col-span-4 lg:sticky lg:top-28 lg:self-start'
          }
        >
          <h2
            id={titleId}
            className={`font-display font-extrabold tracking-[-0.03em] leading-[1.02] text-[clamp(2.25rem,5vw,3.5rem)] ${
              stacked ? 'lg:col-span-6' : ''
            }`}
          >
            <SplitText text={title} />
          </h2>
          {intro && (
            <Reveal
              delay={120}
              className={`text-muted leading-relaxed ${stacked ? 'lg:col-span-6' : 'mt-4'}`}
            >
              {intro}
            </Reveal>
          )}
        </header>
        <div className={stacked ? '' : 'lg:col-span-8'}>{children}</div>
      </div>
    </section>
  );
};
