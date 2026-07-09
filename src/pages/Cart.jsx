import { Link, useNavigate } from 'react-router-dom';
import SEO from '../components/SEO/SEO';
import QuantityStepper from '../components/QuantityStepper/QuantityStepper';
import PromoInput from '../components/PromoInput/PromoInput';
import Button from '../components/Button/Button';
import EmptyState from '../components/EmptyState/EmptyState';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency } from '../utils/formatters';

/** Cart page — a running receipt: line items, promo, and the grand total. */
export default function Cart() {
  const { items, restaurantId, restaurantName, totals, promoCode, updateQuantity, removeItem, applyPromoCode, removePromoCode } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container-app py-16">
        <SEO title="Your cart" />
        <EmptyState
          icon="🧾"
          title="Your cart is empty"
          description="Add dishes from a restaurant to see them here."
          action={<Link to="/restaurants"><Button>Browse restaurants</Button></Link>}
        />
      </div>
    );
  }

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="container-app max-w-3xl py-8">
      <SEO title="Your cart" />
      <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">Your order</h1>
      <p className="mt-1 text-sm text-[var(--color-ink-soft)]">
        From <Link to={`/restaurants/${restaurantId}`} className="text-[var(--color-teal)] underline">{restaurantName}</Link>
      </p>

      {/* Receipt-style ticket: perforated top edge, dashed item rows, mono figures */}
      <div className="ticket mt-6 overflow-hidden">
        <div className="perf-edge" aria-hidden="true" />
        <div className="divide-y divide-dashed divide-[var(--color-line)] p-5">
          {items.map((item) => (
            <div key={item.foodId} className="flex items-center justify-between gap-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-[var(--color-ink)]">{item.name}</p>
                <p className="price text-sm text-[var(--color-ink-soft)]">{formatCurrency(item.price)} each</p>
              </div>
              <QuantityStepper quantity={item.qty} onChange={(qty) => updateQuantity(item.foodId, qty)} />
              <p className="price w-20 shrink-0 text-right text-sm">{formatCurrency(item.price * item.qty)}</p>
              <button
                onClick={() => removeItem(item.foodId)}
                aria-label={`Remove ${item.name}`}
                className="text-[var(--color-chili)] hover:opacity-70"
              >
                🗑
              </button>
            </div>
          ))}
        </div>

        <div className="border-t border-[var(--color-line)] p-5">
          <PromoInput appliedCode={promoCode} onApply={applyPromoCode} onRemove={removePromoCode} />
        </div>

        <div className="perf-edge rotate-180" aria-hidden="true" />

        <div className="space-y-2 p-5 font-mono text-sm">
          <div className="flex justify-between text-[var(--color-ink-soft)]">
            <span>Subtotal</span><span>{formatCurrency(totals.subtotal)}</span>
          </div>
          {totals.discount > 0 && (
            <div className="flex justify-between text-[var(--color-teal)]">
              <span>Discount ({promoCode})</span><span>−{formatCurrency(totals.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-[var(--color-ink-soft)]">
            <span>Delivery fee</span><span>{totals.deliveryFee === 0 ? 'Free' : formatCurrency(totals.deliveryFee)}</span>
          </div>
          <div className="flex justify-between text-[var(--color-ink-soft)]">
            <span>Taxes</span><span>{formatCurrency(totals.tax)}</span>
          </div>
          <div className="flex justify-between border-t border-dashed border-[var(--color-line)] pt-2 text-base font-semibold text-[var(--color-ink)]">
            <span>Grand total</span><span>{formatCurrency(totals.total)}</span>
          </div>
        </div>
      </div>

      <Button fullWidth size="lg" className="mt-6" onClick={handleCheckout}>
        Proceed to checkout
      </Button>
    </div>
  );
}
