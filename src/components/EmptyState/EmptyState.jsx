/** Shown when a list has nothing to display — an empty cart, no search matches, etc. */
export default function EmptyState({ icon = '🍽️', title, description, action }) {
  return (
    <div className="ticket flex flex-col items-center gap-2 px-6 py-14 text-center">
      <span className="text-4xl" aria-hidden="true">{icon}</span>
      <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">{title}</h3>
      {description && <p className="max-w-sm text-sm text-[var(--color-ink-soft)]">{description}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
