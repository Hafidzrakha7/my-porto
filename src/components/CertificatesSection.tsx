import React, { useState } from 'react';
import { Copy, Check, Maximize2 } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';
import type { CertificateItem } from '../data/portfolioData';
import { Reveal, SectionLayout } from './Reveal';

interface Props {
  onInspect: (cert: CertificateItem) => void;
  onNotify?: (message: string) => void;
}

export const CertificatesSection: React.FC<Props> = ({ onInspect, onNotify }) => {
  const [filter, setFilter] = useState<'all' | 'ds' | 'se'>('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    onNotify?.(`Kredensial ID ${code} berhasil disalin!`);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const filtered = CERTIFICATES.filter((cert) => {
    if (filter === 'all') return true;
    if (filter === 'ds') return cert.category === 'Data Science';
    if (filter === 'se') return cert.category === 'Software Engineering';
    return true;
  });

  const filters = [
    { key: 'all' as const, label: 'Semua', count: CERTIFICATES.length },
    {
      key: 'ds' as const,
      label: 'Data Science',
      count: CERTIFICATES.filter((c) => c.category === 'Data Science').length,
    },
    {
      key: 'se' as const,
      label: 'Software Eng',
      count: CERTIFICATES.filter((c) => c.category === 'Software Engineering').length,
    },
  ];

  return (
    <SectionLayout
      id="certificates"
      title="Sertifikasi"
      className="py-16 sm:py-24"
      intro={
        <>
          Kelulusan kurikulum teknis resmi yang diterbitkan oleh{' '}
          <strong className="text-ink font-semibold">DQLab (UMN &amp; Xeratic)</strong> dan{' '}
          <strong className="text-ink font-semibold">RevoU Coding Camp</strong>. Klik sertifikat untuk melihat detail HD.
          <div role="group" aria-label="Filter sertifikat" className="flex flex-wrap gap-2 mt-6">
            {filters.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  aria-pressed={active}
                  className={`min-h-10 px-4 rounded-full border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-accent bg-accent text-on-accent'
                      : 'border-ink/15 text-muted hover:text-ink hover:border-ink/40'
                  }`}
                >
                  {f.label} <span className={`tabular ${active ? 'opacity-70' : ''}`}>({f.count})</span>
                </button>
              );
            })}
          </div>
        </>
      }
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {filtered.map((cert, idx) => (
          <Reveal
            key={cert.id}
            delay={idx * 80}
            className="group rounded-2xl border border-ink/10 bg-ink/[0.025] hover:border-ink/25 transition-colors p-5 flex flex-col justify-between cursor-pointer"
          >
            <div onClick={() => onInspect(cert)} className="space-y-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-ink/10 bg-rule">
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-paper/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-xs font-medium text-ink backdrop-blur-[2px]">
                  <Maximize2 className="w-4 h-4 text-accent" />
                  <span>Perbesar HD</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-muted tabular">
                  <span className="text-accent font-medium">{cert.issuer}</span>
                  <span>{cert.issueDate}</span>
                </div>
                <h3 className="mt-1.5 font-display text-lg font-bold text-ink group-hover:text-accent transition-colors leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
                  {cert.description}
                </p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-ink/10 flex items-center justify-between gap-2 text-xs font-mono">
              <span className="text-muted truncate">
                ID: <span className="text-ink">{cert.code}</span>
              </span>
              <button
                type="button"
                onClick={(e) => handleCopy(cert.code, e)}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-3 py-1.5 text-ink hover:border-accent/60 hover:text-accent transition-colors cursor-pointer"
                title="Salin No. Kredensial"
              >
                {copiedCode === cert.code ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-accent" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionLayout>
  );
};
