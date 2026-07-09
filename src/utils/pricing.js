import { TAX_RATE, FREE_DELIVERY_THRESHOLD, PROMO_CODES } from './constants';

/**
 * Computes the full price breakdown for a cart.
 * @param {Array<{price:number, qty:number}>} items
 * @param {number} baseDeliveryFee - restaurant-specific delivery fee
 * @param {string|null} promoCode - applied promo code, if any
 */
export function calculateTotals(items, baseDeliveryFee = 25, promoCode = null) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  let deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : baseDeliveryFee;
  let discount = 0;

  const promo = promoCode ? PROMO_CODES[promoCode.toUpperCase()] : null;
  if (promo) {
    if (promo.type === 'percent') discount = Math.round((subtotal * promo.value) / 100);
    if (promo.type === 'flat') discount = Math.min(promo.value, subtotal);
    if (promo.type === 'shipping') deliveryFee = 0;
  }

  const taxableAmount = Math.max(subtotal - discount, 0);
  const tax = Math.round(taxableAmount * TAX_RATE);
  const total = Math.max(taxableAmount + tax + deliveryFee, 0);

  return { subtotal, deliveryFee, discount, tax, total, promo: promo ? promoCode.toUpperCase() : null };
}
