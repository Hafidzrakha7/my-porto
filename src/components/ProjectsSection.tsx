import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS_DATA, PROFILE } from '../data/portfolioData';
import type { ProjectItem } from '../data/portfolioData';
import { Reveal, SectionLayout } from './Reveal';

interface ProjectDialogProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const ProjectDialog: React.FC<ProjectDialogProps> = ({ project, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleClose = () => {
    document.documentElement.style.overflow = '';
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          dialogRef.current?.close();
        }
      }}
      className="project-dialog m-auto w-[min(56rem,calc(100vw-2rem))] max-h-[calc(100svh-2rem)] overflow-y-auto rounded-3xl border border-ink/10 bg-paper p-0 text-ink shadow-2xl"
    >
      {project && (
        <div className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-accent">{project.category}</p>
              <h3
                id="project-dialog-title"
                className="mt-1 font-display text-2xl sm:text-4xl font-extrabold tracking-[-0.03em]"
              >
                {project.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="shrink-0 min-h-11 px-4 rounded-full border border-ink/15 text-sm font-semibold hover:border-ink/40 transition-colors cursor-pointer"
            >
              Tutup
            </button>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-ink/10 bg-paper aspect-[1024/462]">
            <img
              src={project.image}
              alt={`Screenshot ${project.name}`}
              className="h-full w-full object-contain"
            />
          </div>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-ink/90">
            {project.description}
          </p>

          {project.highlights.length > 0 && (
            <ul className="mt-5 space-y-2 text-sm text-muted">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-ink/40" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Teknologi">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-ink/10 bg-ink/[0.04] px-3 py-1 text-sm text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`https://github.com/search?q=${project.repoName}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-12 px-6 rounded-full bg-accent text-on-accent font-semibold hover:bg-ink transition-colors"
            >
              Lihat kode di GitHub
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
};

interface Props {
  onNotify?: (message: string) => void;
}

export const ProjectsSection: React.FC<Props> = () => {
  const [activeId, setActiveId] = useState(PROJECTS_DATA[0].id);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);

  const activeProject = PROJECTS_DATA.find((p) => p.id === activeId) ?? PROJECTS_DATA[0];

  const openModal = (project: ProjectItem, triggerEl: HTMLButtonElement) => {
    returnFocusRef.current = triggerEl;
    setSelectedProject(project);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.setProperty('--ry', `${x * 8}deg`);
    e.currentTarget.style.setProperty('--rx', `${y * -6}deg`);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--ry', '0deg');
    e.currentTarget.style.setProperty('--rx', '0deg');
  };

  return (
    <SectionLayout
      id="projects"
      title="Project Yang Pernah Di Lakukan"
      stacked
      className="py-16 sm:py-28"
      intro={
        <>
          Hasil project &amp; repositori yang pernah saya rancang dan bangun. Pilih salah satu untuk melihat screenshot dan detailnya, atau jelajahi{' '}
          <a
            href={`${PROFILE.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-ink"
          >
            GitHub
          </a>
          .
        </>
      }
    >
      <div className="lg:grid lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Editorial List */}
        <ol className="lg:col-span-5 grid gap-8 sm:grid-cols-2 lg:block lg:border-t lg:border-ink/10">
          {PROJECTS_DATA.map((project, idx) => {
            const isSelected = activeProject.id === project.id;
            return (
              <Reveal
                key={project.id}
                as="li"
                from="left"
                delay={(idx % 4) * 80}
                className="lg:border-b lg:border-ink/10"
              >
                <article data-project={project.id}>
                  <button
                    type="button"
                    onClick={(e) => openModal(project, e.currentTarget)}
                    onMouseEnter={() => setActiveId(project.id)}
                    onFocus={() => setActiveId(project.id)}
                    aria-haspopup="dialog"
                    className="group w-full text-left lg:py-6 lg:px-3 lg:-mx-3 lg:rounded-2xl flex flex-wrap gap-x-4 items-baseline transition-colors lg:hover:bg-ink/[0.03] cursor-pointer"
                  >
                    <img
                      decoding="async"
                      src={project.image}
                      alt=""
                      loading="lazy"
                      className="lg:hidden w-full mb-4 aspect-[1024/462] object-contain rounded-xl border border-ink/10 bg-paper transition-transform duration-500 group-active:scale-[0.98]"
                    />
                    <span
                      className={`tabular text-sm transition-colors ${
                        isSelected ? 'lg:text-accent' : ''
                      } text-muted`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span
                        className={`block font-display text-xl sm:text-2xl font-bold tracking-tight transition-[color,transform] duration-300 ease-out ${
                          isSelected ? 'lg:text-ink lg:translate-x-1.5' : 'lg:text-ink/55'
                        } group-hover:text-ink lg:group-hover:translate-x-1.5`}
                      >
                        {project.name}
                      </span>
                      <span className="mt-1 block text-sm text-muted">
                        {project.category} · {project.techStack.slice(0, 3).join(', ')}
                      </span>
                      <span className="lg:hidden mt-3 block text-sm leading-relaxed text-ink/85 line-clamp-3">
                        {project.description}
                      </span>
                      <span className="lg:hidden mt-3 inline-flex min-h-11 items-center rounded-full border border-ink/15 px-4 text-sm font-semibold text-ink">
                        Lihat detail
                      </span>
                    </span>
                  </button>
                </article>
              </Reveal>
            );
          })}
        </ol>

        {/* Right Column: Sticky Interactive Preview */}
        <div className="hidden lg:block lg:col-span-7">
          <div className="sticky top-28">
            <div
              className="tilt relative overflow-hidden rounded-2xl aspect-[1024/462] border border-ink/10 bg-paper cursor-pointer"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onClick={() => setSelectedProject(activeProject)}
            >
              {PROJECTS_DATA.map((project) => (
                <img
                  key={project.id}
                  decoding="async"
                  src={project.image}
                  alt={project.id === activeProject.id ? `Screenshot ${project.name}` : ''}
                  aria-hidden={project.id !== activeProject.id}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-contain transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                    project.id === activeProject.id
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-[1.03]'
                  }`}
                />
              ))}
            </div>

            <div className="mt-5 flex items-start justify-between gap-6">
              <p className="max-w-lg leading-relaxed text-ink/85">
                {activeProject.description}
              </p>
              <button
                type="button"
                onClick={(e) => openModal(activeProject, e.currentTarget)}
                aria-haspopup="dialog"
                className="shrink-0 min-h-11 px-5 rounded-full bg-ink text-paper text-sm font-semibold hover:bg-accent hover:text-on-accent transition-colors cursor-pointer"
              >
                Lihat detail
              </button>
            </div>
          </div>
        </div>
      </div>

      <ProjectDialog
        project={selectedProject}
        onClose={() => {
          setSelectedProject(null);
          returnFocusRef.current?.focus();
        }}
      />
    </SectionLayout>
  );
};
