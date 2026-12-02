import React from 'react';
import { Reveal, SectionLayout } from './Reveal';

export const EducationSection: React.FC = () => {
  return (
    <SectionLayout id="education" title="Pendidikan" className="py-16 sm:py-20">
      <div className="space-y-10">
        <Reveal from="left" className="grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-8">
          <p className="text-sm text-muted tabular pt-1.5">Semester 5</p>
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink">
              Universitas Pamulang
            </h3>
            <p className="mt-1 text-muted">S1 Teknik Informatika</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink/90">
              Mempelajari dasar pembuatan perangkat lunak, logika pemrograman, pengelolaan database, serta pengembangan website.
            </p>
          </div>
        </Reveal>

        <Reveal from="left" delay={120} className="grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-8 pt-8 border-t border-ink/10">
          <p className="text-sm text-muted tabular pt-1.5">2024</p>
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink">
              RevoU Coding Camp &amp; DQLab
            </h3>
            <p className="mt-1 text-muted">Kelas Dasar Pemrograman Web &amp; Pengolahan Data</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink/90">
              Menyelesaikan kelas dasar pemrograman web di RevoU serta empat pelatihan pengolahan data menggunakan Python, SQL, dan R di DQLab.
            </p>
          </div>
        </Reveal>
      </div>
    </SectionLayout>
  );
};
