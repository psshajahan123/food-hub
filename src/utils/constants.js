// Central place for magic numbers/strings used across FoodHub.
// Keeping these here means pricing rules or storage keys only change in one spot.

export const TAX_RATE = 0.05; // 5% tax applied to subtotal
export const FREE_DELIVERY_THRESHOLD = 500; // orders above this get free delivery

export const STORAGE_KEYS = {
  AUTH_USER: 'foodhub_auth_user',
  CART: 'foodhub_cart',
};

export const ORDER_STATUS = {
  PLACED: 'Placed',
  PREPARING: 'Preparing',
  OUT_FOR_DELIVERY: 'Out for Delivery',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

export const PROMO_CODES = {
  FOODHUB10: { type: 'percent', value: 10, label: '10% off' },
  WELCOME50: { type: 'flat', value: 50, label: '₹50 off' },
  FREESHIP: { type: 'shipping', value: 0, label: 'Free delivery' },
};

export const PAYMENT_METHODS = ['UPI', 'Credit / Debit Card', 'Cash on Delivery', 'Wallet'];

export const CUISINES = [
  'Kerala', 'South Indian', 'North Indian', 'Punjabi', 'Chinese', 'Asian',
  'Italian', 'Pizza', 'American', 'Burgers', 'Vietnamese', 'Mughlai', 'Healthy', 'Salads',
];
