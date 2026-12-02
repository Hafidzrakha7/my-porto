import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { Reveal, SplitText } from './Reveal';

const CURRENT_YEAR = new Date().getFullYear();

interface Props {
  onNotify?: (message: string) => void;
}

export const ContactSection: React.FC<Props> = ({ onNotify }) => {
  const [copied, setCopied] = useState(false);
  const [emailUser, emailDomain] = PROFILE.email.split('@');

  const handleCopy = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    onNotify?.(`Email ${PROFILE.email} berhasil disalin!`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="horizon mb-14 sm:mb-20" aria-hidden="true" />

        <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-ink/[0.02]">
          {/* Subtle atmospheric backdrop matching mysuf.com */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-paper via-paper/95 to-accent/[0.07]"
          />

          <div className="relative max-w-[44rem] px-6 py-14 sm:px-12 sm:py-20 lg:py-24">
            <Reveal>
              <img
                decoding="async"
                src={PROFILE.avatar}
                alt={`Foto ${PROFILE.name}`}
                loading="lazy"
                width={96}
                height={96}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover object-top border border-ink/20"
              />
            </Reveal>

            <h2
              id="contact-title"
              className="mt-6 font-display font-extrabold tracking-[-0.035em] leading-[0.98] text-[clamp(2.5rem,7vw,5rem)] text-ink"
            >
              <SplitText text="Mari ngobrol." delay={120} />
            </h2>

            <Reveal delay={120}>
              <p className="mt-5 max-w-md text-ink/85 leading-relaxed">
                Jika ada kebutuhan magang, posisi junior developer, atau ingin berdiskusi soal salah satu project di atas, silakan hubungi saya lewat email berikut.
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="mt-6 inline-block text-left font-display font-bold tracking-[-0.02em] text-[clamp(1.25rem,4.4vw,2rem)] leading-tight text-link text-ink cursor-pointer"
                title="Klik untuk menyalin email"
              >
                {emailUser}@<wbr />
                {emailDomain}
              </button>
              {copied && (
                <span className="ml-3 text-xs font-mono text-accent">Tersalin!</span>
              )}
            </Reveal>

            <Reveal delay={220} className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center min-h-12 px-6 rounded-full bg-accent text-on-accent font-semibold hover:bg-ink transition-colors"
              >
                Kirim email
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-12 px-6 rounded-full border border-ink/25 bg-paper/50 text-ink font-semibold hover:border-ink/60 transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-12 px-6 rounded-full border border-ink/25 bg-paper/50 text-ink font-semibold hover:border-ink/60 transition-colors"
              >
                LinkedIn
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="border-t border-ink/10 py-6 text-sm text-muted flex flex-wrap items-center justify-between gap-2">
        <p>© {CURRENT_YEAR} {PROFILE.name}</p>
        <a href="#about" className="min-h-11 inline-flex items-center hover:text-ink transition-colors">
          Kembali ke atas
        </a>
      </footer>
    </>
  );
};
