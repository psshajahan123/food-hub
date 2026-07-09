import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import SEO from '../components/SEO/SEO';
import Button from '../components/Button/Button';
import EmptyState from '../components/EmptyState/EmptyState';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { createOrder } from '../services/orderService';
import { validateAddress } from '../utils/validators';
import { PAYMENT_METHODS } from '../utils/constants';
import { formatCurrency } from '../utils/formatters';

/** Checkout: pick/add a delivery address, choose payment, place the order. */
export default function Checkout() {
  const { items, restaurantId, restaurantName, totals, promoCode, clearCart } = useCart();
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const addresses = user?.addresses || [];
  const [selectedAddressId, setSelectedAddressId] = useState(addresses.find((a) => a.isDefault)?.id || addresses[0]?.id || null);
  const [showAddForm, setShowAddForm] = useState(addresses.length === 0);
  const [newAddress, setNewAddress] = useState({ label: '', line1: '', city: '', zip: '' });
  const [addressErrors, setAddressErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [placing, setPlacing] = useState(false);

  const selectedAddress = addresses.find((a) => a.id === selectedAddressId);

  if (items.length === 0) {
    return (
      <div className="container-app py-16">
        <EmptyState icon="🧾" title="Nothing to check out" description="Your cart is empty." action={<Link to="/restaurants"><Button>Browse restaurants</Button></Link>} />
      </div>
    );
  }

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    const errors = validateAddress(newAddress);
    setAddressErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const address = { ...newAddress, id: `a-${Date.now()}`, isDefault: addresses.length === 0 };
    const updatedAddresses = [...addresses, address];
    try {
      await updateUser({ addresses: updatedAddresses });
      setSelectedAddressId(address.id);
      setShowAddForm(false);
      setNewAddress({ label: '', line1: '', city: '', zip: '' });
      showToast('Address saved');
    } catch (err) {
      showToast(err.message || 'Could not save address', 'error');
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      showToast('Please choose or add a delivery address.', 'error');
      return;
    }
    setPlacing(true);
    try {
      const order = await createOrder({
        userId: user.id,
        restaurantId,
        restaurantName,
        items,
        subtotal: totals.subtotal,
        deliveryFee: totals.deliveryFee,
        tax: totals.tax,
        discount: totals.discount,
        promo: promoCode,
        total: totals.total,
        address: `${selectedAddress.line1}, ${selectedAddress.city} ${selectedAddress.zip}`,
        paymentMethod,
        status: 'Placed',
      });
      clearCart();
      navigate(`/order-success/${order.id}`);
    } catch (err) {
      showToast(err.message || 'Could not place order.', 'error');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="container-app max-w-3xl py-8">
      <SEO title="Checkout" />
      <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">Checkout</h1>

      {/* Delivery address */}
      <section className="ticket mt-6 p-5">
        <h2 className="font-display text-lg font-semibold text-[var(--color-ink)]">Delivery address</h2>

        <div className="mt-3 space-y-2">
          {addresses.map((addr) => (
            <label key={addr.id} className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm ${selectedAddressId === addr.id ? 'border-[var(--color-teal)] bg-[var(--color-teal-soft)]' : 'border-[var(--color-line)]'}`}>
              <input
                type="radio"
                name="address"
                checked={selectedAddressId === addr.id}
                onChange={() => setSelectedAddressId(addr.id)}
                className="mt-1"
              />
              <span>
                <span className="font-medium">{addr.label}</span>
                <br />
                {addr.line1}, {addr.city} {addr.zip}
              </span>
            </label>
          ))}
        </div>

        {showAddForm ? (
          <form onSubmit={handleSaveAddress} className="mt-4 space-y-3 border-t border-dashed border-[var(--color-line)] pt-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <input
                  placeholder="Label (e.g. Home, Work)"
                  value={newAddress.label}
                  onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                  className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm"
                />
                {addressErrors.label && <p className="mt-1 text-xs text-[var(--color-chili)]">{addressErrors.label}</p>}
              </div>
              <div className="col-span-2">
                <input
                  placeholder="Full address"
                  value={newAddress.line1}
                  onChange={(e) => setNewAddress({ ...newAddress, line1: e.target.value })}
                  className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm"
                />
                {addressErrors.line1 && <p className="mt-1 text-xs text-[var(--color-chili)]">{addressErrors.line1}</p>}
              </div>
              <div>
                <input
                  placeholder="City"
                  value={newAddress.city}
                  onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                  className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm"
                />
                {addressErrors.city && <p className="mt-1 text-xs text-[var(--color-chili)]">{addressErrors.city}</p>}
              </div>
              <div>
                <input
                  placeholder="Pincode"
                  value={newAddress.zip}
                  onChange={(e) => setNewAddress({ ...newAddress, zip: e.target.value })}
                  className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm"
                />
                {addressErrors.zip && <p className="mt-1 text-xs text-[var(--color-chili)]">{addressErrors.zip}</p>}
              </div>
            </div>
            <div className="flex gap-3">
              <Button type="submit" size="sm">Save address</Button>
              {addresses.length > 0 && <Button type="button" variant="ghost" size="sm" onClick={() => setShowAddForm(false)}>Cancel</Button>}
            </div>
          </form>
        ) : (
          <Button variant="ghost" size="sm" className="mt-3" onClick={() => setShowAddForm(true)}>+ Add new address</Button>
        )}
      </section>

      {/* Payment method */}
      <section className="ticket mt-5 p-5">
        <h2 className="font-display text-lg font-semibold text-[var(--color-ink)]">Payment method</h2>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PAYMENT_METHODS.map((method) => (
            <label key={method} className={`cursor-pointer rounded-lg border p-3 text-center text-sm ${paymentMethod === method ? 'border-[var(--color-teal)] bg-[var(--color-teal-soft)]' : 'border-[var(--color-line)]'}`}>
              <input type="radio" name="payment" className="sr-only" checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} />
              {method}
            </label>
          ))}
        </div>
      </section>

      {/* Order summary */}
      <section className="ticket mt-5 p-5 font-mono text-sm">
        <div className="flex justify-between text-[var(--color-ink-soft)]"><span>Subtotal</span><span>{formatCurrency(totals.subtotal)}</span></div>
        {totals.discount > 0 && <div className="flex justify-between text-[var(--color-teal)]"><span>Discount</span><span>−{formatCurrency(totals.discount)}</span></div>}
        <div className="flex justify-between text-[var(--color-ink-soft)]"><span>Delivery fee</span><span>{totals.deliveryFee === 0 ? 'Free' : formatCurrency(totals.deliveryFee)}</span></div>
        <div className="flex justify-between text-[var(--color-ink-soft)]"><span>Taxes</span><span>{formatCurrency(totals.tax)}</span></div>
        <div className="mt-2 flex justify-between border-t border-dashed border-[var(--color-line)] pt-2 text-base font-semibold text-[var(--color-ink)]"><span>Grand total</span><span>{formatCurrency(totals.total)}</span></div>
      </section>

      <Button fullWidth size="lg" className="mt-6" onClick={handlePlaceOrder} loading={placing}>
        Place order · {formatCurrency(totals.total)}
      </Button>
    </div>
  );
}
