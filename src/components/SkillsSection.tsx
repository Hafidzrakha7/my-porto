import React from 'react';
import { Reveal, SectionLayout } from './Reveal';

const SKILL_GROUPS = [
  {
    category: 'Tampilan Website',
    description: 'Membuat tampilan web yang rapi dan nyaman digunakan di komputer maupun HP.',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML & CSS', 'Vite'],
  },
  {
    category: 'Sistem & Server',
    description: 'Menghubungkan tampilan website dengan data dan alur kerja di belakang layar.',
    items: ['Golang (Sedang dipelajari)', 'REST API', 'Node.js', 'Logika Program'],
  },
  {
    category: 'Pengolahan Data',
    description: 'Merapikan data mentah dan mengolahnya agar lebih mudah dibaca.',
    items: ['Python', 'Pandas & NumPy', 'R', 'Pembersihan Data', 'Analisis Data Dasar'],
  },
  {
    category: 'Database & Alat Kerja',
    description: 'Mengelola penyimpanan data serta mencatat setiap perubahan kode.',
    items: ['PostgreSQL', 'MySQL', 'SQL Dasar', 'Git & GitHub', 'VS Code'],
  },
];

export const SkillsSection: React.FC = () => {
  return (
    <SectionLayout id="skills" title="Keahlian" className="py-16 sm:py-20">
      <dl>
        {SKILL_GROUPS.map((group, idx) => (
          <Reveal
            key={group.category}
            delay={idx * 90}
            className="grid gap-3 py-7 border-b border-ink/10 first:pt-0 last:border-b-0 sm:grid-cols-[11rem_1fr] sm:gap-8"
          >
            <dt>
              <span className="text-lg font-bold text-ink">{group.category}</span>
              <span className="block text-sm text-muted mt-1 leading-snug">
                {group.description}
              </span>
            </dt>
            <dd>
              <ul className="sheen flex flex-wrap gap-2 rounded-xl">
                {group.items.map((item, itemIdx) => (
                  <li
                    key={item}
                    style={{ '--i': itemIdx } as React.CSSProperties}
                    className="chip rounded-full border border-ink/10 bg-ink/[0.03] px-3.5 py-1.5 text-sm text-ink transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </SectionLayout>
  );
};
