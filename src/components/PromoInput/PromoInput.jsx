import { useState } from 'react';
import Button from '../Button/Button';
import { PROMO_CODES } from '../../utils/constants';

/** Lets the shopper enter a promo code; validates against the known list client-side. */
export default function PromoInput({ appliedCode, onApply, onRemove }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const handleApply = () => {
    const upper = code.trim().toUpperCase();
    if (!upper) return;
    if (!PROMO_CODES[upper]) {
      setError('That promo code isn\u2019t valid.');
      return;
    }
    setError('');
    onApply(upper);
    setCode('');
  };

  if (appliedCode) {
    return (
      <div className="flex items-center justify-between rounded-lg border border-dashed border-[var(--color-teal)] bg-[var(--color-teal-soft)] px-3 py-2 text-sm">
        <span className="font-mono font-medium text-[var(--color-teal-dark)]">
          {appliedCode} applied — {PROMO_CODES[appliedCode]?.label}
        </span>
        <button onClick={onRemove} className="text-[var(--color-chili)] underline">
          Remove
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Promo code (try FOODHUB10)"
          className="flex-1 rounded-lg border border-[var(--color-line)] px-3 py-2 text-sm uppercase focus:border-[var(--color-teal)]"
        />
        <Button variant="outline" size="sm" onClick={handleApply}>Apply</Button>
      </div>
      {error && <p className="mt-1 text-xs text-[var(--color-chili)]">{error}</p>}
    </div>
  );
}
