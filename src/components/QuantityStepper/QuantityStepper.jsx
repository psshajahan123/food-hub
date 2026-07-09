/** Plus/minus quantity control. Calling onChange(0) is treated as "remove" by the caller. */
export default function QuantityStepper({ quantity, onChange, min = 0, max = 20 }) {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-[var(--color-teal)] px-1 py-1">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        className="flex h-6 w-6 items-center justify-center rounded-full text-[var(--color-teal)] hover:bg-[var(--color-teal-soft)]"
      >
        −
      </button>
      <span className="min-w-[1.5rem] text-center font-mono text-sm font-medium" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, quantity + 1))}
        className="flex h-6 w-6 items-center justify-center rounded-full text-[var(--color-teal)] hover:bg-[var(--color-teal-soft)]"
      >
        +
      </button>
    </div>
  );
}
