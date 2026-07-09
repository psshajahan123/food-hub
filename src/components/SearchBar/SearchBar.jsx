/** Controlled search input with a leading icon and optional clear button. */
export default function SearchBar({ value, onChange, placeholder = 'Search…', className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-ink-soft)]" aria-hidden="true">
        ⌕
      </span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] py-3 pl-11 pr-10 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-soft)] focus:border-[var(--color-teal)]"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-lg leading-none text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
        >
          ×
        </button>
      )}
    </div>
  );
}
