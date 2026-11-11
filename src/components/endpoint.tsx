import type { ReactNode } from 'react';

const methodStyles: Record<string, string> = {
  GET: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
  POST: 'bg-blue-500/12 text-blue-700 dark:text-blue-400 border-blue-500/30',
  PUT: 'bg-amber-500/12 text-amber-700 dark:text-amber-400 border-amber-500/30',
  PATCH: 'bg-amber-500/12 text-amber-700 dark:text-amber-400 border-amber-500/30',
  DELETE: 'bg-red-500/12 text-red-700 dark:text-red-400 border-red-500/30',
};

/** An API endpoint header: method badge, path and the auth it needs */
export function Endpoint({
  method,
  path,
  auth = 'bearer',
  children,
}: {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  auth?: 'bearer' | 'none' | 'api-key';
  children?: ReactNode;
}) {
  const authLabel = auth === 'bearer' ? 'Bearer token' : auth === 'api-key' ? 'API key' : 'No auth';
  return (
    <div className="not-prose my-4 rounded-xl border border-fd-border bg-fd-card">
      <div className="flex flex-wrap items-center gap-3 px-4 py-3">
        <span
          className={`rounded-md border px-2 py-0.5 font-mono text-xs font-semibold ${methodStyles[method] ?? ''}`}
        >
          {method}
        </span>
        <code className="font-mono text-sm font-medium">{path}</code>
        <span className="ml-auto rounded-full border border-fd-border px-2 py-0.5 text-[11px] text-fd-muted-foreground">
          {authLabel}
        </span>
      </div>
      {children ? (
        <div className="border-t border-fd-border px-4 py-3 text-sm text-fd-muted-foreground">{children}</div>
      ) : null}
    </div>
  );
}
