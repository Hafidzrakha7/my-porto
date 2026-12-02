import React, { useState, useEffect } from 'react';
import { X, Copy, Check, ShieldCheck } from 'lucide-react';
import type { CertificateItem } from '../data/portfolioData';

interface Props {
  cert: CertificateItem | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<Props> = ({ cert, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!cert) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(cert.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-paper/85 backdrop-blur-md cursor-pointer select-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[92vh] rounded-3xl bg-paper border border-ink/15 p-5 sm:p-8 shadow-2xl flex flex-col justify-between overflow-hidden cursor-default text-left"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 z-20 min-h-10 px-4 rounded-full border border-ink/15 text-xs font-semibold text-ink hover:border-ink/40 flex items-center gap-1.5 transition-colors cursor-pointer"
          title="Tutup (ESC)"
        >
          <X className="w-4 h-4" />
          <span>Tutup</span>
        </button>

        <div className="pr-24 mb-4 space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-accent font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>
              {cert.issuer} · {cert.category}
            </span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">{cert.title}</h3>
        </div>

        <div className="relative w-full flex-1 max-h-[62vh] rounded-2xl overflow-hidden bg-rule flex items-center justify-center p-2 border border-ink/10">
          <img
            src={cert.image}
            alt={cert.title}
            className="max-w-full max-h-full object-contain rounded-lg shadow-xl"
          />
        </div>

        <div className="pt-5 mt-4 border-t border-ink/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-2 text-muted">
            <span className="font-semibold text-ink">No. Kredensial:</span>
            <span className="text-ink bg-ink/[0.06] border border-ink/10 px-3 py-1 rounded-full font-semibold select-all">
              {cert.code}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-accent hover:bg-ink text-on-accent font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Tersalin!' : 'Salin Kredensial'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
