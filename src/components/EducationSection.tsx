import React from 'react';
import { Reveal, SectionLayout } from './Reveal';

export const EducationSection: React.FC = () => {
  return (
    <SectionLayout id="education" title="Pendidikan" className="py-16 sm:py-20">
      <div className="space-y-10">
        <Reveal from="left" className="grid gap-3 sm:grid-cols-[12rem_1fr] sm:gap-8">
          <p className="text-sm text-muted tabular pt-1.5">Semester 5 menuju 6</p>
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink">
              Universitas Pamulang
            </h3>
            <p className="mt-1 text-muted">S1 Teknik Informatika</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink/90">
              Saat ini sedang menempuh pendidikan jenjang sarjana pada Semester 5 menuju Semester 6, dengan fokus pada rekayasa perangkat lunak, struktur data, manajemen basis data, serta pengembangan aplikasi berbasis web.
            </p>
          </div>
        </Reveal>
      </div>
    </SectionLayout>
  );
};
