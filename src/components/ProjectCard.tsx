import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Globe } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const isSubdomain = Boolean(project.subdomain);

  return (
    <article
      className={[
        'scroll-reveal group flex flex-col justify-between rounded-2xl border border-ink/12 bg-canvas-elevated p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[0_14px_34px_-18px_rgba(20,20,19,0.22)] dark:border-white/12 dark:bg-night-elevated dark:hover:border-white/25 dark:hover:shadow-[0_14px_34px_-18px_rgba(0,0,0,0.6)]',
        featured ? 'sm:p-7' : '',
      ].join(' ')}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-ink-faint dark:text-[#969186]">
            {project.categoryLabel}
          </span>
          {isSubdomain ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-live/25 bg-live/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-live dark:border-live-dark/30 dark:bg-live-dark/15 dark:text-live-dark">
              <span className="h-1.5 w-1.5 rounded-full bg-live dark:bg-live-dark" aria-hidden="true" />
              Live on timiowoeye.com
            </span>
          ) : (
            <span className="font-mono text-[11px] text-ink-faint dark:text-[#8E8A80]">
              {project.year}
            </span>
          )}
        </div>

        <h3 className="mt-4 font-serif text-3xl leading-tight tracking-editorial text-ink dark:text-[#F3F1EB]">
          <Link
            to={`/projects/${project.slug}`}
            className="transition-colors hover:text-accent dark:hover:text-accent-dark"
          >
            {project.name}
          </Link>
        </h3>

        <p className="mt-1 text-sm font-medium text-ink-muted dark:text-[#C5C0B6]">
          {project.tagline}
        </p>

        {project.subdomain && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:text-accent-hover dark:text-accent-dark dark:decoration-accent-dark/40"
          >
            <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{project.subdomain}</span>
            <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
        )}

        <p className="mt-4 text-sm leading-relaxed text-ink-muted dark:text-[#A39F96]">
          {project.summary}
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-ink/8 dark:border-white/8">
        <ul className="flex flex-wrap gap-1.5" aria-label={`${project.name} technologies`}>
          {project.stack.slice(0, 5).map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-canvas-subtle px-2.5 py-1 font-mono text-[11px] text-ink-muted dark:bg-night-subtle dark:text-[#B5B0A6]"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-accent dark:bg-[#F3F1EB] dark:text-night dark:hover:bg-accent-dark dark:hover:text-white"
            aria-label={`Open ${project.name} live site`}
          >
            <span>Visit {project.subdomain ? 'Platform' : 'Live Site'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex min-h-[38px] items-center gap-1 text-xs font-semibold text-ink-muted transition-colors hover:text-ink dark:text-[#B5B0A6] dark:hover:text-white"
            aria-label={`Read details for ${project.name}`}
          >
            <span>Project Details</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
