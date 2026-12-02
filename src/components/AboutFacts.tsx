import React from 'react';
import { Reveal } from './Reveal';

const FACTS = [
  {
    label: 'Sekarang',
    value: 'Mahasiswa Semester 5 Teknik Informatika, Universitas Pamulang',
  },
  {
    label: 'Fokus Belajar',
    value: 'Mendalami bahasa Golang untuk arsitektur backend yang scalable',
  },
  {
    label: 'Akreditasi',
    value: '5 sertifikasi resmi: RevoU Coding Camp & DQLab (Python, SQL, R)',
  },
  {
    label: 'Stack utama',
    value: 'React, TypeScript, Tailwind CSS, Python, SQL, R, Golang',
  },
];

export const AboutFacts: React.FC = () => {
  return (
    <dl
      aria-label="Ringkasan"
      className="relative grid gap-x-10 gap-y-6 pb-16 sm:pb-24 sm:grid-cols-2 lg:grid-cols-4"
    >
      {FACTS.map((fact, idx) => (
        <Reveal key={fact.label} delay={idx * 90} className="fact-line">
          <dt className="text-xs font-semibold text-muted">{fact.label}</dt>
          <dd className="mt-1.5 text-sm leading-relaxed text-ink">{fact.value}</dd>
        </Reveal>
      ))}
    </dl>
  );
};
