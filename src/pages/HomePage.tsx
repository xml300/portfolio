import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ACTIVE_SUBDOMAIN_PROJECTS,
  SELECTED_PUBLIC_PROJECTS,
} from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const CAPABILITIES = [
  {
    index: '01',
    title: 'Full-Stack Web Platforms',
    description:
      'End-to-end TypeScript applications built with React, Vite, React Router, Next.js, Express, Drizzle ORM, and PostgreSQL—designed for speed and maintainability.',
  },
  {
    index: '02',
    title: 'AI & Financial Workflows',
    description:
      'Purpose-built software like CareerOS, WealthOS, and Fund Pool that turns messy personal workflows—career tracking, cash flow, and pooled investments—into calm daily systems.',
  },
  {
    index: '03',
    title: 'Mobile & Developer Infrastructure',
    description:
      'Native Kotlin Android apps, self-hosted F-Droid distribution infrastructure, Turborepo monorepos, and automated bots engineered to run reliably in production.',
  },
];

export function HomePage() {
  useDocumentTitle('Timi Owoeye — Full-Stack Software Engineer');

  return (
    <div>
      {/* Editorial Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-20">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent dark:text-accent-dark">
            Full-Stack Software Engineer
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.04] tracking-editorial text-ink dark:text-[#F3F1EB] sm:text-6xl md:text-7xl">
            Building calm, durable software for work, finance, and learning.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted dark:text-[#B5B0A6] sm:text-lg">
            I&apos;m Timi Owoeye. I design and ship full-stack TypeScript web platforms,
            AI-assisted productivity tools, and native Android apps—from data schema to
            production deployment.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#active-platforms"
              id="hero-active-platforms-cta"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-accent dark:bg-[#F3F1EB] dark:text-night dark:hover:bg-accent-dark dark:hover:text-white"
            >
              <span>Explore Active Platforms</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/projects"
              id="hero-all-projects-cta"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-ink/15 bg-canvas-elevated px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/35 hover:bg-canvas-subtle dark:border-white/15 dark:bg-night-elevated dark:text-[#F3F1EB] dark:hover:border-white/30 dark:hover:bg-night-subtle"
            >
              <span>All Projects</span>
            </Link>
            <a
              href="https://github.com/xml300"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink dark:text-[#A39F96] dark:hover:text-white"
            >
              <span>github.com/xml300</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Live Subdomain Index Strip */}
        <div className="mt-14 rounded-2xl border border-ink/12 bg-canvas-elevated p-5 dark:border-white/12 dark:bg-night-elevated sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span
                className="h-2 w-2 rounded-full bg-live dark:bg-live-dark"
                aria-hidden="true"
              />
              <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-ink dark:text-[#F3F1EB]">
                Active Ecosystem — *.timiowoeye.com
              </h2>
            </div>
            <span className="font-mono text-xs text-ink-faint dark:text-[#8E8A80]">
              {ACTIVE_SUBDOMAIN_PROJECTS.length} live production endpoints
            </span>
          </div>

          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {ACTIVE_SUBDOMAIN_PROJECTS.map((project) => (
              <li key={project.slug}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col justify-between rounded-xl border border-ink/10 bg-canvas/70 px-4 py-3.5 transition-colors hover:border-accent/50 hover:bg-canvas dark:border-white/10 dark:bg-night/60 dark:hover:border-accent-dark/50 dark:hover:bg-night"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-ink dark:text-[#F3F1EB]">
                      {project.name}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-ink-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent dark:group-hover:text-accent-dark"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="mt-1 font-mono text-[11px] text-ink-muted dark:text-[#969186]">
                    {project.subdomain}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured Active Platforms (*.timiowoeye.com) */}
      <section
        id="active-platforms"
        className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint dark:text-[#8E8A80]">
              01 / Production Systems
            </p>
            <h2 className="mt-2 font-serif text-4xl tracking-editorial text-ink dark:text-[#F3F1EB] sm:text-5xl">
              Active Platforms
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted dark:text-[#A39F96]">
            Live web applications actively hosted across{' '}
            <code className="font-mono text-xs text-ink dark:text-[#F3F1EB]">
              *.timiowoeye.com
            </code>
            , spanning AI career management, personal finance, education, and group investing.
          </p>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-2">
          {ACTIVE_SUBDOMAIN_PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} featured />
          ))}
        </div>
      </section>

      {/* Selected Open Source & Web Builds */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint dark:text-[#8E8A80]">
              02 / Selected Archive
            </p>
            <h2 className="mt-2 font-serif text-4xl tracking-editorial text-ink dark:text-[#F3F1EB] sm:text-5xl">
              Open Source &amp; Experiments
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover dark:text-accent-dark"
          >
            <span>Browse all projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-2">
          {SELECTED_PUBLIC_PROJECTS.slice(0, 2).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Engineering Craft */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="border-t border-ink/12 pt-12 dark:border-white/12">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint dark:text-[#8E8A80]">
            03 / Engineering Focus
          </p>
          <h2 className="mt-2 font-serif text-4xl tracking-editorial text-ink dark:text-[#F3F1EB] sm:text-5xl">
            How I build software
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <div key={cap.index} className="scroll-reveal space-y-3">
                <span className="font-mono text-xs text-accent dark:text-accent-dark">
                  {cap.index}
                </span>
                <h3 className="font-serif text-2xl tracking-editorial text-ink dark:text-[#F3F1EB]">
                  {cap.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted dark:text-[#A39F96]">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Callout */}
      <section className="mx-auto max-w-6xl px-5 pt-8 sm:px-8">
        <div className="rounded-2xl border border-ink/12 bg-ink px-6 py-10 text-canvas dark:border-white/12 dark:bg-night-elevated sm:px-10 sm:py-14">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-canvas/65 dark:text-[#969186]">
                Get in touch
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-tight tracking-editorial sm:text-5xl">
                Have a product or engineering challenge in mind?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-canvas/75 dark:text-[#A39F96]">
                I&apos;m open to full-stack engineering roles, technical consulting, and
                collaborative product builds.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-canvas px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-accent hover:text-white dark:bg-[#F3F1EB] dark:text-night dark:hover:bg-accent-dark dark:hover:text-white"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
