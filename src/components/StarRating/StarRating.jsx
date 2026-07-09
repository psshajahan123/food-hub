import { formatRating } from '../../utils/formatters';

/** Read-only rating badge, styled like a rubber stamp — the app's signature motif. */
export function RatingStamp({ rating, className = '' }) {
  const tone = rating >= 4 ? 'text-[var(--color-teal)]' : rating >= 3 ? 'text-[var(--color-mango-dark)]' : 'text-[var(--color-chili)]';
  return (
    <span className={`stamp ${tone} ${className}`} aria-label={`Rated ${formatRating(rating)} out of 5`}>
      ★ {formatRating(rating)}
    </span>
  );
}

/** Interactive 1-5 star picker, used when leaving a restaurant review. */
export function StarInput({ value, onChange }) {
  return (
    <div role="radiogroup" aria-label="Rating" className="flex gap-1 text-2xl">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} star${star > 1 ? 's' : ''}`}
          onClick={() => onChange(star)}
          className={star <= value ? 'text-[var(--color-mango)]' : 'text-[var(--color-line)]'}
        >
          ★
        </button>
      ))}
    </div>
  );
}
