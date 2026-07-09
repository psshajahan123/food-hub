// Small, pure formatting helpers — no side effects, easy to unit test.

/** Formats a number as Indian Rupees, e.g. 1234.5 -> "₹1,234.50" */
export function formatCurrency(amount) {
  const value = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/** Formats an ISO date string into a short, readable date. */
export function formatDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

/** Formats an ISO date string into a readable date + time. */
export function formatDateTime(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

/** Clamps and rounds a rating to one decimal for display, e.g. 4.567 -> "4.6" */
export function formatRating(rating) {
  return (Math.round(Number(rating) * 10) / 10).toFixed(1);
}

/** Generates a short, human-friendly order code from an order id. */
export function orderCode(id) {
  return `FH-${String(id).toUpperCase()}`;
}
