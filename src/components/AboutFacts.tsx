import React from 'react';
import { Reveal } from './Reveal';

const FACTS = [
  {
    label: 'Saat Ini',
    value: 'Mahasiswa S1 Teknik Informatika (Semester 5 menuju Semester 6), Universitas Pamulang.',
  },
  {
    label: 'Aktivitas',
    value: 'Bekerja sebagai Freelance Developer di sela perkuliahan serta mengerjakan beberapa proyek kampus.',
  },
  {
    label: 'Teknologi Utama',
    value: 'React, TypeScript, Tailwind CSS, Python, SQL, R, dan Golang.',
  },
];

export const AboutFacts: React.FC = () => {
  return (
    <dl
      aria-label="Ringkasan"
      className="relative grid gap-x-10 gap-y-6 pb-16 sm:pb-24 sm:grid-cols-2 lg:grid-cols-3"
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
