import { useToast } from '../../hooks/useToast';

const STYLES = {
  success: 'border-[var(--color-teal)] text-[var(--color-teal-dark)]',
  error: 'border-[var(--color-chili)] text-[var(--color-chili)]',
  info: 'border-[var(--color-ink-soft)] text-[var(--color-ink)]',
};

/** Renders the active toast queue, fixed to the bottom-right (bottom-center on mobile). */
export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4 sm:inset-x-auto sm:right-4 sm:items-end"
      aria-live="assertive"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`ticket flex w-full max-w-sm items-center justify-between gap-3 border-l-4 px-4 py-3 text-sm shadow-lg ${STYLES[toast.type] || STYLES.info}`}
        >
          <span>{toast.message}</span>
          <button
            onClick={() => removeToast(toast.id)}
            aria-label="Dismiss notification"
            className="shrink-0 text-lg leading-none text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
