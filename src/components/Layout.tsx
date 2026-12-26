import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { ACTIVE_SUBDOMAIN_PROJECTS } from '../data/projects';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects', end: false },
  { to: '/about', label: 'About', end: true },
  { to: '/contact', label: 'Contact', end: true },
];

export function Layout() {
  const [dark, setDark] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    const el = popoverRef.current;
    if (el && el.matches(':popover-open')) {
      (el as HTMLElement & { hidePopover?: () => void }).hidePopover?.();
    }
  }, [location.pathname]);

  useEffect(() => {
    const el = popoverRef.current;
    if (!el) return;
    const onToggle = (event: Event) => {
      const toggleEvent = event as Event & { newState?: string };
      setMenuOpen(toggleEvent.newState === 'open');
    };
    el.addEventListener('toggle', onToggle);
    return () => el.removeEventListener('toggle', onToggle);
  }, []);

  function toggleTheme() {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('theme', next ? 'dark' : 'light');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  return (
    <div className="paper-grain min-h-screen flex flex-col bg-canvas text-ink transition-colors duration-200 dark:bg-night dark:text-[#F3F1EB]">
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-md bg-ink px-4 py-2 text-sm font-medium text-canvas shadow-md dark:bg-[#F3F1EB] dark:text-night"
      >
        Skip to main content
      </a>

      <header className="site-header sticky top-0 z-40 border-b border-ink/10 bg-canvas/90 backdrop-blur-md dark:border-white/10 dark:bg-night/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link
            to="/"
            className="group inline-flex items-baseline gap-2.5 text-ink dark:text-[#F3F1EB]"
            id="brand-home-link"
          >
            <span className="font-serif text-2xl tracking-editorial">Timi Owoeye</span>
            <span className="hidden font-mono text-xs text-ink-muted dark:text-[#A39F96] sm:inline">
              timiowoeye.com
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-5">
            <nav aria-label="Primary" className="flex items-center">
              <ul className="hidden items-center gap-1 md:flex">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        [
                          'inline-flex min-h-[40px] items-center rounded-md px-3.5 py-2 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-ink text-canvas dark:bg-[#F3F1EB] dark:text-night'
                            : 'text-ink-muted hover:bg-canvas-subtle hover:text-ink dark:text-[#B5B0A6] dark:hover:bg-night-subtle dark:hover:text-white',
                        ].join(' ')
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                id="mobile-menu-button"
                className="menu-button inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-2 rounded-md border border-ink/15 bg-canvas-elevated px-3 text-sm font-medium text-ink transition-colors hover:bg-canvas-subtle dark:border-white/15 dark:bg-night-elevated dark:text-[#F3F1EB] dark:hover:bg-night-subtle md:hidden"
                aria-controls="mobile-nav-menu"
                aria-expanded={menuOpen}
                {...({
                  popovertarget: 'mobile-nav-menu',
                  popovertargetaction: 'toggle',
                } as Record<string, string>)}
              >
                {menuOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
                <span>Menu</span>
              </button>

              <div
                ref={popoverRef}
                id="mobile-nav-menu"
                className="mobile-nav-popover rounded-xl border border-ink/15 bg-canvas-elevated p-3 text-ink shadow-xl dark:border-white/15 dark:bg-night-elevated dark:text-[#F3F1EB]"
                {...({ popover: 'auto' } as Record<string, string>)}
              >
                <ul className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) =>
                          [
                            'flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors',
                            isActive
                              ? 'bg-ink text-canvas dark:bg-[#F3F1EB] dark:text-night'
                              : 'text-ink-muted hover:bg-canvas-subtle hover:text-ink dark:text-[#B5B0A6] dark:hover:bg-night-subtle dark:hover:text-white',
                          ].join(' ')
                        }
                      >
                        <span>{item.label}</span>
                      </NavLink>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 border-t border-ink/10 pt-3 dark:border-white/10">
                  <p className="px-3.5 pb-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-faint dark:text-[#8E8A80]">
                    Active Platforms
                  </p>
                  <ul className="flex flex-col gap-0.5">
                    {ACTIVE_SUBDOMAIN_PROJECTS.map((project) => (
                      <li key={project.slug}>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex min-h-[40px] items-center justify-between rounded-lg px-3.5 py-2 text-xs font-medium text-ink-muted transition-colors hover:bg-canvas-subtle hover:text-ink dark:text-[#B5B0A6] dark:hover:bg-night-subtle dark:hover:text-white"
                        >
                          <span>{project.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </nav>

            <button
              type="button"
              id="theme-toggle-button"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-ink/15 bg-canvas-elevated text-ink transition-colors hover:bg-canvas-subtle dark:border-white/15 dark:bg-night-elevated dark:text-[#F3F1EB] dark:hover:bg-night-subtle"
            >
              {dark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-24 border-t border-ink/10 bg-canvas-subtle/60 dark:border-white/10 dark:bg-night-elevated/60">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl tracking-editorial text-ink dark:text-[#F3F1EB]">
                Timi Owoeye
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted dark:text-[#A39F96]">
                Full-stack software engineer crafting durable web platforms, personal finance
                systems, AI career tools, and developer infrastructure.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-medium">
                <a
                  href="https://github.com/xml300"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent dark:text-[#F3F1EB] dark:decoration-white/25 dark:hover:text-accent-dark"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="mailto:timiowoeye@gmail.com"
                  className="inline-flex items-center gap-1 text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent dark:text-[#F3F1EB] dark:decoration-white/25 dark:hover:text-accent-dark"
                >
                  timiowoeye@gmail.com
                </a>
              </div>
            </div>

            <div className="md:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-faint dark:text-[#8E8A80]">
                Active on *.timiowoeye.com
              </h2>
              <ul className="mt-4 space-y-2.5">
                {ACTIVE_SUBDOMAIN_PROJECTS.map((project) => (
                  <li key={project.slug}>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink dark:text-[#B5B0A6] dark:hover:text-white"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-live dark:bg-live-dark"
                        aria-hidden="true"
                      />
                      <span className="font-medium text-ink dark:text-[#F3F1EB]">
                        {project.name}
                      </span>
                      <span className="font-mono text-xs text-ink-faint dark:text-[#8E8A80]">
                        {project.subdomain}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-faint dark:text-[#8E8A80]">
                Navigation
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-ink-muted transition-colors hover:text-ink dark:text-[#B5B0A6] dark:hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-ink/10 pt-6 text-xs text-ink-faint dark:border-white/10 dark:text-[#8E8A80] sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {new Date().getFullYear()} Timi Owoeye. Built with React, Vite &amp; Tailwind CSS.</p>
            <p className="font-mono">timiowoeye.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
