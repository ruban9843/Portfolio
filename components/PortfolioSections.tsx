'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCES,
  PORTFOLIO_PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectCategoryFilter,
  type ProjectItem,
  type SkillCategoryFilter,
  filterProjects,
  filterSkillGroups,
} from '@/lib/portfolioData';

interface PortfolioSectionsProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenResume: () => void;
  onOpenContact: (prefilledEmail?: string) => void;
}

const SKILL_FILTERS: SkillCategoryFilter[] = [
  'All',
  'Generative AI',
  'Full-Stack',
  'AI / ML & Data',
  'Cloud & Databases',
];

const PROJECT_FILTERS: ProjectCategoryFilter[] = [
  'All',
  'NL2SQL',
  'RAG',
  'Voice Agents',
];

export default function PortfolioSections({
  onSelectProject,
  onOpenResume,
  onOpenContact,
}: PortfolioSectionsProps) {
  const [skillFilter, setSkillFilter] = useState<SkillCategoryFilter>('All');
  const [projectFilter, setProjectFilter] = useState<ProjectCategoryFilter>('All');
  const [portraitFailed, setPortraitFailed] = useState(false);

  const visibleSkillGroups = filterSkillGroups(SKILL_GROUPS, skillFilter);
  const visibleProjects = filterProjects(PROJECTS, projectFilter);

  return (
    <div className="relative z-10 bg-black text-white">
      {/* About & Portrait Monograph */}
      <section
        id="about"
        className="mx-auto max-w-5xl border-t border-white/10 px-6 py-24 md:py-28"
      >
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="liquid-glass relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-neutral-950 lg:h-full lg:aspect-auto lg:min-h-[420px]">
              {!portraitFailed ? (
                <>
                  <Image
                    src={PORTFOLIO_PROFILE.portraitSrc}
                    alt="Portrait of Ruban M, Software and Generative AI Engineer"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    priority
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="object-cover object-top brightness-[0.94] contrast-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-900 p-8 text-center">
                  <span
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                    className="text-4xl text-white"
                  >
                    Ruban M
                  </span>
                  <span className="mt-2 text-xs text-white/60">
                    Software &amp; Generative AI Engineer
                  </span>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 p-6">
                <p
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                  className="text-2xl text-white"
                >
                  {PORTFOLIO_PROFILE.name}
                </p>
                <p className="mt-1 text-xs text-white/75">
                  {PORTFOLIO_PROFILE.location}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="space-y-6">
              <p className="text-xs font-medium tracking-wide text-white/55">
                About
              </p>
              <h2
                style={{ fontFamily: "'Instrument Serif', serif" }}
                className="text-balance text-4xl leading-tight tracking-tight text-white md:text-5xl"
              >
                Full-stack rigor, shaped for agentic AI systems.
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                {PORTFOLIO_PROFILE.professionalSummary}
              </p>
            </div>

            <div className="space-y-6 border-t border-white/10 pt-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-white/50">Current Role</p>
                  <p className="mt-1.5 text-sm font-medium text-white">
                    Software Developer, Adamsbridge
                  </p>
                  <p className="mt-0.5 text-xs tabular-nums text-white/60">
                    2026 – Present · Coimbatore
                  </p>
                </div>
                <div>
                  <p className="text-xs text-white/50">Education</p>
                  <p className="mt-1.5 text-sm font-medium text-white">
                    {PORTFOLIO_PROFILE.education.degree}
                  </p>
                  <p className="mt-0.5 text-xs tabular-nums text-white/60">
                    {PORTFOLIO_PROFILE.education.institution} · CGPA{' '}
                    {PORTFOLIO_PROFILE.education.cgpa}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="liquid-glass inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>View Resume</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap px-4 py-2.5 text-sm font-medium text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>{PORTFOLIO_PROFILE.email}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Technical Capabilities */}
      <section
        id="experience"
        className="mx-auto max-w-5xl border-t border-white/10 px-6 py-24"
      >
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-white/55">
              Career
            </p>
            <h2
              style={{ fontFamily: "'Instrument Serif', serif" }}
              className="mt-2 text-4xl tracking-tight text-white md:text-5xl"
            >
              Experience
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/65">
            Building production web platforms and LLM-native pipelines from database schema to user interface.
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {EXPERIENCES.map((exp, index) => (
            <article
              key={exp.id}
              className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12"
            >
              <div className="space-y-1.5 md:col-span-4">
                <p className="text-xs tabular-nums text-white/50">
                  0{index + 1} · {exp.period}
                </p>
                <h3
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                  className="text-2xl text-white"
                >
                  {exp.role}
                </h3>
                <p className="text-sm text-white/70">
                  {exp.company} · {exp.location}
                </p>
              </div>

              <div className="space-y-5 md:col-span-8">
                <p className="text-sm leading-relaxed text-white/85">
                  {exp.summary}
                </p>
                <ul className="space-y-2.5 text-sm leading-relaxed text-white/65">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <p className="pt-1 text-xs leading-relaxed text-white/50">
                  {exp.stack.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Skills Explorer */}
        <div className="mt-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-white/55">
                Capabilities
              </p>
              <h3
                style={{ fontFamily: "'Instrument Serif', serif" }}
                className="mt-2 text-3xl tracking-tight text-white md:text-4xl"
              >
                Technical stack
              </h3>
            </div>

            <div
              role="group"
              aria-label="Filter technical skills by discipline"
              className="flex flex-wrap items-center gap-2"
            >
              {SKILL_FILTERS.map((category) => {
                const active = skillFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSkillFilter(category)}
                    className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 ${
                      active
                        ? 'bg-white text-black'
                        : 'liquid-glass text-white/75 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            data-testid="skills-grid"
            className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2"
          >
            {visibleSkillGroups.map((group) => (
              <div
                key={group.id}
                className="border-t border-white/10 pt-5"
              >
                <p className="text-xs text-white/50">{group.category}</p>
                <h4 className="mt-1 text-base font-medium text-white">
                  {group.label}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Projects */}
      <section
        id="projects"
        className="mx-auto max-w-5xl border-t border-white/10 px-6 py-24"
      >
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-white/55">
              Portfolio
            </p>
            <h2
              style={{ fontFamily: "'Instrument Serif', serif" }}
              className="mt-2 text-4xl tracking-tight text-white md:text-5xl"
            >
              Selected works
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-2"
          >
            {PROJECT_FILTERS.map((category) => {
              const active = projectFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setProjectFilter(category)}
                  className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 ${
                    active
                      ? 'bg-white text-black'
                      : 'liquid-glass text-white/75 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="projects-grid"
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {visibleProjects.map((project, index) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-colors hover:border-white/25"
            >
              <div className="space-y-4">
                <p className="text-xs tabular-nums text-white/50">
                  0{index + 1} · {project.category} · {project.year}
                </p>
                <h3
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                  className="text-2xl leading-snug text-white"
                >
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/70">
                  {project.summary}
                </p>
              </div>

              <div className="mt-8 space-y-5 border-t border-white/10 pt-5">
                <p className="text-xs leading-relaxed text-white/50">
                  {project.stack.join(' · ')}
                </p>
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect architecture for ${project.title}`}
                    className="liquid-glass cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
                  >
                    Inspect Architecture
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-medium text-white/70 transition-colors hover:text-white"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Certifications & Quiet Footer */}
      <section
        id="credentials"
        className="mx-auto max-w-5xl border-t border-white/10 px-6 pb-20 pt-20"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-wide text-white/55">
              Credentials
            </p>
            <h2
              style={{ fontFamily: "'Instrument Serif', serif" }}
              className="mt-2 text-3xl tracking-tight text-white md:text-4xl"
            >
              Certifications
            </h2>
          </div>

          <ul className="divide-y divide-white/10 border-t border-white/10 md:col-span-8 md:border-t-0">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert.id}
                className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
              >
                <span className="text-sm font-medium text-white">
                  {cert.title}
                </span>
                <span className="text-xs text-white/55">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </div>

        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row">
          <p>
            {PORTFOLIO_PROFILE.name} · {PORTFOLIO_PROFILE.location}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={() => onOpenContact()}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Contact
            </button>
            <a href="#top" className="transition-colors hover:text-white">
              Back to top
            </a>
          </div>
        </footer>
      </section>
    </div>
  );
}
