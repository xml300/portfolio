import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ACTIVE_SUBDOMAIN_PROJECTS } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const STACK_GROUPS = [
  {
    title: 'Frontend & UI',
    items: ['TypeScript', 'React', 'Vite', 'React Router', 'Next.js', 'Tailwind CSS', 'Three.js'],
  },
  {
    title: 'Backend & Data',
    items: ['Node.js', 'Express', 'PostgreSQL', 'Drizzle ORM', 'REST APIs', 'MCP Servers'],
  },
  {
    title: 'Mobile & Systems',
    items: ['Kotlin', 'Android', 'Turborepo', 'Docker', 'Cloudflare DNS', 'Vercel', 'GitHub Actions'],
  },
];

const PRINCIPLES = [
  {
    title: 'Ship real systems people actually use',
    body: 'Most of my work starts from a real operational bottleneck—career tracking, personal cash flow, classroom material delivery, or group investment reporting—and gets deployed to production under timiowoeye.com.',
  },
  {
    title: 'Type safety from database to interface',
    body: 'I favor TypeScript across the full stack, monorepo contract sharing where it pays off, and predictable data modeling so features stay easy to evolve months later.',
  },
  {
    title: 'Clarity over visual noise',
    body: 'Good software respects attention. I focus on crisp typography, keyboard accessibility, fast page loads, and workflows that get out of the user’s way.',
  },
];

export function AboutPage() {
  useDocumentTitle('About — Timi Owoeye');

  return (
    <div className="mx-auto max-w-5xl px-5 pt-14 pb-10 sm:px-8 sm:pt-20">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent dark:text-accent-dark">
          About
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.06] tracking-editorial text-ink dark:text-[#F3F1EB] sm:text-6xl">
          Software engineer focused on practical, end-to-end products.
        </h1>
        <p className="mt-6 text-base leading-relaxed text-ink-muted dark:text-[#B5B0A6] sm:text-lg">
          I&apos;m Timi Owoeye—a full-stack engineer who enjoys taking ideas from early
          architecture all the way to live production deployments. My work spans modern
          React and TypeScript web applications, backend APIs, AI-assisted workflows, and
          native Android tools.
        </p>
      </div>

      {/* Principles */}
      <section className="mt-16 border-t border-ink/12 pt-12 dark:border-white/12">
        <h2 className="font-serif text-3xl tracking-editorial text-ink dark:text-[#F3F1EB] sm:text-4xl">
          Engineering Principles
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {PRINCIPLES.map((principle, idx) => (
            <div key={principle.title} className="space-y-3">
              <span className="font-mono text-xs text-accent dark:text-accent-dark">
                0{idx + 1}
              </span>
              <h3 className="font-serif text-2xl leading-snug tracking-editorial text-ink dark:text-[#F3F1EB]">
                {principle.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted dark:text-[#A39F96]">
                {principle.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Stack */}
      <section className="mt-16 border-t border-ink/12 pt-12 dark:border-white/12">
        <h2 className="font-serif text-3xl tracking-editorial text-ink dark:text-[#F3F1EB] sm:text-4xl">
          Core Technologies
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {STACK_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-ink/12 bg-canvas-elevated p-6 dark:border-white/12 dark:bg-night-elevated"
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink-faint dark:text-[#8E8A80]">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md bg-canvas-subtle px-3 py-1.5 font-mono text-xs text-ink dark:bg-night-subtle dark:text-[#E2DFD7]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Active Platforms Reference */}
      <section className="mt-16 border-t border-ink/12 pt-12 dark:border-white/12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-3xl tracking-editorial text-ink dark:text-[#F3F1EB] sm:text-4xl">
              Live on *.timiowoeye.com
            </h2>
            <p className="mt-2 text-sm text-ink-muted dark:text-[#A39F96]">
              Production platforms currently running under my domain.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover dark:text-accent-dark"
          >
            <span>View full portfolio</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-6 divide-y divide-ink/10 rounded-2xl border border-ink/12 bg-canvas-elevated dark:divide-white/10 dark:border-white/12 dark:bg-night-elevated">
          {ACTIVE_SUBDOMAIN_PROJECTS.map((project) => (
            <li
              key={project.slug}
              className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium text-ink dark:text-[#F3F1EB]">{project.name}</p>
                <p className="text-xs text-ink-muted dark:text-[#A39F96]">
                  {project.tagline}
                </p>
              </div>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-accent underline decoration-accent/35 underline-offset-4 hover:text-accent-hover dark:text-accent-dark"
              >
                <span>{project.subdomain}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
