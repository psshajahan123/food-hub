import { memo } from 'react';

const EMOJI = {
  'Kerala': '🥥', 'South Indian': '🍛', 'North Indian': '🍲', 'Punjabi': '🫓',
  'Chinese': '🥡', 'Asian': '🍜', 'Italian': '🍝', 'Pizza': '🍕', 'American': '🍔',
  'Burgers': '🍔', 'Vietnamese': '🍲', 'Mughlai': '🍢', 'Healthy': '🥗', 'Salads': '🥗',
};

/** A single tappable cuisine tile — clicking filters the Restaurants page by that cuisine. */
function CategoryCard({ label, active = false, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`ticket flex min-w-[92px] flex-col items-center gap-2 px-4 py-3 text-center transition-colors ${
        active ? 'bg-[var(--color-teal-soft)] ring-2 ring-[var(--color-teal)]' : ''
      }`}
    >
      <span className="text-3xl" aria-hidden="true">{EMOJI[label] || '🍽️'}</span>
      <span className="text-xs font-medium text-[var(--color-ink)]">{label}</span>
    </button>
  );
}

export default memo(CategoryCard);
