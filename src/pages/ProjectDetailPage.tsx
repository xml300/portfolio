import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Globe } from 'lucide-react';
import { ALL_PROJECTS, getProjectBySlug } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ProjectDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  useDocumentTitle(
    project ? `${project.name} — Timi Owoeye` : 'Project Not Found — Timi Owoeye',
  );

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-accent dark:text-accent-dark">
          404
        </p>
        <h1 className="mt-3 font-serif text-5xl tracking-editorial text-ink dark:text-[#F3F1EB]">
          Project not found
        </h1>
        <p className="mt-4 text-sm text-ink-muted dark:text-[#A39F96]">
          The project you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          to="/projects"
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-canvas dark:bg-[#F3F1EB] dark:text-night"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  const currentIndex = ALL_PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? ALL_PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < ALL_PROJECTS.length - 1 ? ALL_PROJECTS[currentIndex + 1] : null;

  return (
    <article className="mx-auto max-w-4xl px-5 pt-12 pb-12 sm:px-8 sm:pt-16">
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink dark:text-[#A39F96] dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>All Projects</span>
      </Link>

      <header className="mt-8 border-b border-ink/12 pb-10 dark:border-white/12">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-wider text-ink-faint dark:text-[#8E8A80]">
            {project.categoryLabel}
          </span>
          <span className="text-ink/25 dark:text-white/25" aria-hidden="true">
            /
          </span>
          <span className="font-mono text-xs text-live dark:text-live-dark">
            {project.status}
          </span>
        </div>

        <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-editorial text-ink dark:text-[#F3F1EB] sm:text-6xl">
          {project.name}
        </h1>
        <p className="mt-3 text-lg text-ink-muted dark:text-[#C5C0B6]">
          {project.tagline}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-accent dark:bg-[#F3F1EB] dark:text-night dark:hover:bg-accent-dark dark:hover:text-white"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>{project.subdomain ?? 'Launch Live App'}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-ink/15 bg-canvas-elevated px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/35 hover:bg-canvas-subtle dark:border-white/15 dark:bg-night-elevated dark:text-[#F3F1EB] dark:hover:border-white/30"
            >
              <span>View Source on GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        <dl className="mt-8 grid gap-5 rounded-xl border border-ink/10 bg-canvas-elevated p-5 dark:border-white/10 dark:bg-night-elevated sm:grid-cols-3">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-faint dark:text-[#8E8A80]">
              Role
            </dt>
            <dd className="mt-1 text-sm font-medium text-ink dark:text-[#F3F1EB]">
              {project.role}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-faint dark:text-[#8E8A80]">
              Year
            </dt>
            <dd className="mt-1 font-mono text-sm text-ink dark:text-[#F3F1EB]">
              {project.year}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-faint dark:text-[#8E8A80]">
              Endpoint
            </dt>
            <dd className="mt-1 truncate font-mono text-xs text-accent dark:text-accent-dark">
              {project.subdomain ?? project.liveUrl.replace(/^https?:\/\//, '')}
            </dd>
          </div>
        </dl>
      </header>

      <div className="mt-10 grid gap-10 md:grid-cols-12">
        <div className="space-y-8 md:col-span-8">
          <section>
            <h2 className="font-serif text-3xl tracking-editorial text-ink dark:text-[#F3F1EB]">
              Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted dark:text-[#B5B0A6]">
              {project.overview}
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl tracking-editorial text-ink dark:text-[#F3F1EB]">
              Key Highlights
            </h2>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted dark:text-[#B5B0A6]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-live dark:text-live-dark"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="md:col-span-4">
          <div className="rounded-2xl border border-ink/12 bg-canvas-elevated p-5 dark:border-white/12 dark:bg-night-elevated">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-faint dark:text-[#8E8A80]">
              Tech Stack
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md bg-canvas-subtle px-3 py-1.5 font-mono text-xs text-ink dark:bg-night-subtle dark:text-[#E2DFD7]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Adjacent projects"
        className="mt-16 grid gap-4 border-t border-ink/12 pt-8 dark:border-white/12 sm:grid-cols-2"
      >
        <div>
          {prevProject && (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group flex flex-col rounded-xl border border-ink/10 bg-canvas-elevated p-4 transition-colors hover:border-ink/25 dark:border-white/10 dark:bg-night-elevated dark:hover:border-white/25"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-ink-faint dark:text-[#8E8A80]">
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                Previous
              </span>
              <span className="mt-1 font-serif text-2xl text-ink transition-colors group-hover:text-accent dark:text-[#F3F1EB] dark:group-hover:text-accent-dark">
                {prevProject.name}
              </span>
            </Link>
          )}
        </div>
        <div>
          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-end rounded-xl border border-ink/10 bg-canvas-elevated p-4 text-right transition-colors hover:border-ink/25 dark:border-white/10 dark:bg-night-elevated dark:hover:border-white/25"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-ink-faint dark:text-[#8E8A80]">
                Next
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="mt-1 font-serif text-2xl text-ink transition-colors group-hover:text-accent dark:text-[#F3F1EB] dark:group-hover:text-accent-dark">
                {nextProject.name}
              </span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
