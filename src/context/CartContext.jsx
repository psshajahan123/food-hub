import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../utils/constants';
import { calculateTotals } from '../utils/pricing';

export const CartContext = createContext(null);

/**
 * Cart is scoped to a single restaurant at a time (like most delivery apps —
 * you can't checkout with items from two kitchens in one order). Adding a
 * food from a different restaurant prompts the caller to clear the cart first.
 */
export function CartProvider({ children }) {
  const [restaurantId, setRestaurantId] = useState(null);
  const [restaurantName, setRestaurantName] = useState(null);
  const [deliveryFee, setDeliveryFee] = useState(25);
  const [items, setItems] = useState([]); // [{ foodId, name, price, qty, image }]
  const [promoCode, setPromoCode] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CART);
      if (raw) {
        const saved = JSON.parse(raw);
        setRestaurantId(saved.restaurantId ?? null);
        setRestaurantName(saved.restaurantName ?? null);
        setDeliveryFee(saved.deliveryFee ?? 25);
        setItems(saved.items ?? []);
        setPromoCode(saved.promoCode ?? null);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEYS.CART);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.CART,
      JSON.stringify({ restaurantId, restaurantName, deliveryFee, items, promoCode })
    );
  }, [restaurantId, restaurantName, deliveryFee, items, promoCode]);

  /** Returns true if adding this food requires clearing the current cart first. */
  const conflictsWithCart = useCallback(
    (foodRestaurantId) => items.length > 0 && restaurantId && restaurantId !== foodRestaurantId,
    [items, restaurantId]
  );

  const addItem = useCallback((food, restaurant) => {
    setRestaurantId(restaurant.id);
    setRestaurantName(restaurant.name);
    setDeliveryFee(restaurant.deliveryFee ?? 25);
    setItems((prev) => {
      const existing = prev.find((i) => i.foodId === food.id);
      if (existing) {
        return prev.map((i) => (i.foodId === food.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { foodId: food.id, name: food.name, price: food.price, image: food.image, qty: 1 }];
    });
  }, []);

  const removeItem = useCallback((foodId) => {
    setItems((prev) => {
      const next = prev.filter((i) => i.foodId !== foodId);
      if (next.length === 0) {
        setRestaurantId(null);
        setRestaurantName(null);
        setPromoCode(null);
      }
      return next;
    });
  }, []);

  const updateQuantity = useCallback((foodId, qty) => {
    if (qty <= 0) {
      removeItem(foodId);
      return;
    }
    setItems((prev) => prev.map((i) => (i.foodId === foodId ? { ...i, qty } : i)));
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setItems([]);
    setRestaurantId(null);
    setRestaurantName(null);
    setPromoCode(null);
  }, []);

  const applyPromoCode = useCallback((code) => setPromoCode(code), []);
  const removePromoCode = useCallback(() => setPromoCode(null), []);

  const totals = useMemo(() => calculateTotals(items, deliveryFee, promoCode), [items, deliveryFee, promoCode]);
  const itemCount = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items]);

  const value = useMemo(
    () => ({
      items,
      restaurantId,
      restaurantName,
      promoCode,
      itemCount,
      totals,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      applyPromoCode,
      removePromoCode,
      conflictsWithCart,
    }),
    [items, restaurantId, restaurantName, promoCode, itemCount, totals, addItem, removeItem, updateQuantity, clearCart, applyPromoCode, removePromoCode, conflictsWithCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
