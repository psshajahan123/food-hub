/** Simple prev/next + numbered pagination, used by list and admin table pages. */
export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="mt-8 flex items-center justify-center gap-2" aria-label="Pagination">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="rounded-full px-3 py-1.5 text-sm font-medium text-[var(--color-ink-soft)] hover:bg-[var(--color-teal-soft)] disabled:opacity-40"
      >
        ‹ Prev
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          aria-current={p === page ? 'page' : undefined}
          className={`h-9 w-9 rounded-full font-mono text-sm font-medium transition-colors ${
            p === page ? 'bg-[var(--color-teal)] text-white' : 'text-[var(--color-ink-soft)] hover:bg-[var(--color-teal-soft)]'
          }`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="rounded-full px-3 py-1.5 text-sm font-medium text-[var(--color-ink-soft)] hover:bg-[var(--color-teal-soft)] disabled:opacity-40"
      >
        Next ›
      </button>
    </nav>
  );
}
