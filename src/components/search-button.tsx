'use client';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { Search } from 'lucide-react';

/** Large search trigger for the landing page; opens the same dialog as ⌘K */
export function SearchButton() {
  const { setOpenSearch } = useSearchContext();

  return (
    <button
      type="button"
      onClick={() => setOpenSearch(true)}
      className="group flex w-full max-w-xl items-center gap-3 rounded-xl border border-fd-border bg-fd-card px-4 py-3 text-left text-[15px] text-fd-muted-foreground shadow-sm transition-colors hover:border-fd-primary/40 hover:text-fd-foreground"
    >
      <Search className="size-4 shrink-0" />
      <span className="flex-1">Search the docs…</span>
      <kbd className="hidden rounded-md border border-fd-border bg-fd-background px-1.5 py-0.5 font-sans text-[11px] sm:inline">
        Ctrl K
      </kbd>
    </button>
  );
}
