/** Full-page loader, used as the React.Suspense fallback for route chunks. */
export function PageLoader() {
  return (
    <div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-3" role="status" aria-live="polite">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--color-teal-soft)] border-t-[var(--color-teal)]" />
      <p className="font-mono text-sm text-[var(--color-ink-soft)]">Firing up the kitchen…</p>
    </div>
  );
}

/** Small inline spinner for buttons or tight spaces. */
export function InlineLoader({ label = 'Loading' }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-[var(--color-ink-soft)]" role="status">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--color-teal-soft)] border-t-[var(--color-teal)]" />
      {label}
    </span>
  );
}

/** Skeleton card, shown while restaurant/food grids are loading — avoids layout jump. */
export function CardSkeleton() {
  return (
    <div className="ticket overflow-hidden">
      <div className="skeleton h-36 w-full" />
      <div className="space-y-2 p-4">
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-3 w-1/2 rounded" />
        <div className="skeleton h-3 w-2/3 rounded" />
      </div>
    </div>
  );
}
