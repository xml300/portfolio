import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found — Timi Owoeye');

  return (
    <div className="mx-auto max-w-3xl px-5 py-28 text-center sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent dark:text-accent-dark">
        Error 404
      </p>
      <h1 className="mt-4 font-serif text-5xl tracking-editorial text-ink dark:text-[#F3F1EB] sm:text-6xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 text-sm text-ink-muted dark:text-[#A39F96]">
        The route you requested isn&apos;t part of this portfolio. Head back home or browse
        active projects.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-canvas dark:bg-[#F3F1EB] dark:text-night"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
        <Link
          to="/projects"
          className="inline-flex min-h-[44px] items-center rounded-lg border border-ink/15 bg-canvas-elevated px-5 py-2.5 text-sm font-semibold text-ink dark:border-white/15 dark:bg-night-elevated dark:text-[#F3F1EB]"
        >
          <span>View Projects</span>
        </Link>
      </div>
    </div>
  );
}
