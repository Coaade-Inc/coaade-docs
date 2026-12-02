'use client';
import { useSearchContext } from 'fumadocs-ui/contexts/search';

/** Large search box for the landing page; opens the same dialog as Ctrl K */
export function SearchButton() {
  const { setOpenSearch } = useSearchContext();

  return (
    <button
      type="button"
      onClick={() => setOpenSearch(true)}
      className="flex h-11 w-full max-w-md items-center gap-3 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-card)] px-4 text-left text-[14px] text-[var(--v2-text-dim)] transition-colors hover:border-[var(--v2-border-light)] hover:text-[var(--v2-text-muted)]"
    >
      <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <circle cx="11" cy="11" r="7" />
        <path strokeLinecap="round" d="m20 20-3.5-3.5" />
      </svg>
      <span className="flex-1">Search the docs…</span>
      <kbd className="rounded border border-[var(--v2-border)] px-1.5 py-0.5 font-sans text-[11px]">Ctrl K</kbd>
    </button>
  );
}
