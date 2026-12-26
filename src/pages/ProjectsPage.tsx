import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ALL_PROJECTS, type ProjectCategory } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

type FilterValue = 'all' | ProjectCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All Projects' },
  { value: 'active-platform', label: 'Active (*.timiowoeye.com)' },
  { value: 'web-app', label: 'Web Apps' },
  { value: 'open-source', label: 'Open Source' },
];

export function ProjectsPage() {
  useDocumentTitle('Projects — Timi Owoeye');
  const [filter, setFilter] = useState<FilterValue>('all');
  const [query, setQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return ALL_PROJECTS.filter((project) => {
      const matchesFilter = filter === 'all' || project.category === filter;
      if (!matchesFilter) return false;
      if (!normalized) return true;
      return (
        project.name.toLowerCase().includes(normalized) ||
        project.tagline.toLowerCase().includes(normalized) ||
        project.summary.toLowerCase().includes(normalized) ||
        (project.subdomain?.toLowerCase().includes(normalized) ?? false) ||
        project.stack.some((tech) => tech.toLowerCase().includes(normalized))
      );
    });
  }, [filter, query]);

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-8 sm:pt-20">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent dark:text-accent-dark">
          Project Directory
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.06] tracking-editorial text-ink dark:text-[#F3F1EB] sm:text-6xl">
          Selected work &amp; active platforms
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted dark:text-[#A39F96]">
          Live systems running on{' '}
          <code className="font-mono text-xs text-ink dark:text-[#F3F1EB]">
            *.timiowoeye.com
          </code>{' '}
          alongside public web applications and open-source engineering builds.
        </p>
      </div>

      {/* Filter and Search Controls */}
      <div className="mt-10 flex flex-col gap-4 border-y border-ink/12 py-5 dark:border-white/12 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {FILTERS.map((item) => {
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                id={`filter-${item.value}`}
                aria-pressed={active}
                onClick={() => setFilter(item.value)}
                className={[
                  'inline-flex min-h-[38px] items-center rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors',
                  active
                    ? 'bg-ink text-canvas dark:bg-[#F3F1EB] dark:text-night'
                    : 'border border-ink/12 bg-canvas-elevated text-ink-muted hover:border-ink/30 hover:text-ink dark:border-white/12 dark:bg-night-elevated dark:text-[#B5B0A6] dark:hover:border-white/25 dark:hover:text-white',
                ].join(' ')}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="project-search" className="visually-hidden">
            Search projects by name, domain, or technology
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-faint dark:text-[#8E8A80]"
            aria-hidden="true"
          />
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name, stack, domain..."
            className="w-full min-h-[40px] rounded-lg border border-ink/15 bg-canvas-elevated py-2 pr-3.5 pl-10 text-sm text-ink placeholder:text-ink-faint focus:border-accent dark:border-white/15 dark:bg-night-elevated dark:text-[#F3F1EB] dark:placeholder:text-[#8E8A80]"
          />
        </div>
      </div>

      <p className="mt-6 font-mono text-xs text-ink-faint dark:text-[#8E8A80]" aria-live="polite">
        Showing {filteredProjects.length} of {ALL_PROJECTS.length} projects
      </p>

      {filteredProjects.length > 0 ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featured={project.featured}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-ink/12 bg-canvas-elevated p-10 text-center dark:border-white/12 dark:bg-night-elevated">
          <p className="font-serif text-2xl text-ink dark:text-[#F3F1EB]">
            No matching projects found
          </p>
          <p className="mt-2 text-sm text-ink-muted dark:text-[#A39F96]">
            Try clearing your search query or switching to All Projects.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-canvas dark:bg-[#F3F1EB] dark:text-night"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
