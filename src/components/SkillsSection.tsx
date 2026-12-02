import React from 'react';
import { Reveal, SectionLayout } from './Reveal';

const SKILL_GROUPS = [
  {
    category: 'Frontend & Web',
    description: 'Antarmuka web yang reaktif, terstruktur, dan responsif.',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5 / CSS3', 'Vite'],
  },
  {
    category: 'Backend & Study',
    description: 'Logika server, API, serta pendalaman arsitektur backend.',
    items: ['Golang (Sedang dipelajari)', 'RESTful API', 'Node.js', 'Structured Logic'],
  },
  {
    category: 'Data Science',
    description: 'Pengolahan dataset, pembersihan data, dan komputasi statistik.',
    items: ['Python', 'Pandas & NumPy', 'R Language', 'Data Cleaning', 'Exploratory Data Analysis'],
  },
  {
    category: 'Database & Tooling',
    description: 'Query relasional, version control, dan lingkungan kerja.',
    items: ['PostgreSQL', 'MySQL', 'SQL SELECT & Joins', 'Git & GitHub', 'VS Code'],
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
