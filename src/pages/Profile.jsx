import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO/SEO';
import Button from '../components/Button/Button';
import Modal from '../components/Modal/Modal';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { useFetch } from '../hooks/useFetch';
import { getOrdersByUser } from '../services/orderService';
import { validateAddress } from '../utils/validators';
import { formatCurrency, formatDate } from '../utils/formatters';

/** Account page: personal details, saved addresses, and a peek at recent orders. */
export default function Profile() {
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();
  const { data: orders } = useFetch(() => getOrdersByUser(user.id), [user.id]);

  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone || '');
  const [savingInfo, setSavingInfo] = useState(false);

  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [addressForm, setAddressForm] = useState({ label: '', line1: '', city: '', zip: '' });
  const [addressErrors, setAddressErrors] = useState({});

  const handleSaveInfo = async (e) => {
    e.preventDefault();
    setSavingInfo(true);
    try {
      await updateUser({ name, phone });
      showToast('Profile updated');
    } catch (err) {
      showToast(err.message || 'Could not update profile.', 'error');
    } finally {
      setSavingInfo(false);
    }
  };

  const openAddAddress = () => {
    setAddressForm({ label: '', line1: '', city: '', zip: '' });
    setAddressErrors({});
    setAddressModalOpen(true);
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    const errors = validateAddress(addressForm);
    setAddressErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const address = { ...addressForm, id: `a-${Date.now()}`, isDefault: (user.addresses || []).length === 0 };
    try {
      await updateUser({ addresses: [...(user.addresses || []), address] });
      setAddressModalOpen(false);
      showToast('Address added');
    } catch (err) {
      showToast(err.message || 'Could not add address.', 'error');
    }
  };

  const handleDeleteAddress = async (id) => {
    try {
      await updateUser({ addresses: (user.addresses || []).filter((a) => a.id !== id) });
      showToast('Address removed');
    } catch (err) {
      showToast(err.message || 'Could not remove address.', 'error');
    }
  };

  const handleSetDefault = async (id) => {
    const updated = (user.addresses || []).map((a) => ({ ...a, isDefault: a.id === id }));
    await updateUser({ addresses: updated });
  };

  return (
    <div className="container-app max-w-3xl py-8">
      <SEO title="Your profile" />
      <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">Your profile</h1>

      {/* Personal info */}
      <section className="ticket mt-6 p-5">
        <h2 className="font-display text-lg font-semibold text-[var(--color-ink)]">Personal information</h2>
        <form onSubmit={handleSaveInfo} className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-[var(--color-ink)]">Full name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-[var(--color-ink)]">Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-[var(--color-ink)]">Email</label>
            <input value={user.email} disabled className="w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-cream)] p-2.5 text-sm text-[var(--color-ink-soft)]" />
          </div>
          <div className="flex items-end">
            <Button type="submit" loading={savingInfo}>Save changes</Button>
          </div>
        </form>
      </section>

      {/* Address book */}
      <section className="ticket mt-5 p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-[var(--color-ink)]">Address book</h2>
          <Button size="sm" variant="outline" onClick={openAddAddress}>+ Add address</Button>
        </div>
        <div className="mt-4 space-y-3">
          {(user.addresses || []).length === 0 && (
            <p className="text-sm text-[var(--color-ink-soft)]">No saved addresses yet.</p>
          )}
          {(user.addresses || []).map((addr) => (
            <div key={addr.id} className="flex items-start justify-between gap-3 rounded-lg border border-[var(--color-line)] p-3 text-sm">
              <div>
                <p className="font-medium">
                  {addr.label} {addr.isDefault && <span className="stamp ml-1 text-[10px] text-[var(--color-teal)]">Default</span>}
                </p>
                <p className="text-[var(--color-ink-soft)]">{addr.line1}, {addr.city} {addr.zip}</p>
              </div>
              <div className="flex shrink-0 gap-3 text-xs">
                {!addr.isDefault && (
                  <button onClick={() => handleSetDefault(addr.id)} className="text-[var(--color-teal)] underline">Make default</button>
                )}
                <button onClick={() => handleDeleteAddress(addr.id)} className="text-[var(--color-chili)] underline">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent orders */}
      <section className="ticket mt-5 p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-[var(--color-ink)]">Recent orders</h2>
          <Link to="/orders" className="text-sm text-[var(--color-teal)] underline">View all</Link>
        </div>
        <div className="mt-4 space-y-2">
          {(orders || []).length === 0 && <p className="text-sm text-[var(--color-ink-soft)]">No orders yet.</p>}
          {(orders || []).slice(0, 3).map((o) => (
            <div key={o.id} className="flex justify-between text-sm">
              <span>{o.restaurantName} · {formatDate(o.createdAt)}</span>
              <span className="price">{formatCurrency(o.total)}</span>
            </div>
          ))}
        </div>
      </section>

      <Modal
        isOpen={addressModalOpen}
        onClose={() => setAddressModalOpen(false)}
        title="Add a new address"
        footer={
          <>
            <Button variant="ghost" onClick={() => setAddressModalOpen(false)}>Cancel</Button>
            <Button onClick={handleAddAddress}>Save address</Button>
          </>
        }
      >
        <form onSubmit={handleAddAddress} className="space-y-3">
          {['label', 'line1', 'city', 'zip'].map((key) => (
            <div key={key}>
              <input
                placeholder={{ label: 'Label (e.g. Home)', line1: 'Full address', city: 'City', zip: 'Pincode' }[key]}
                value={addressForm[key]}
                onChange={(e) => setAddressForm({ ...addressForm, [key]: e.target.value })}
                className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm"
              />
              {addressErrors[key] && <p className="mt-1 text-xs text-[var(--color-chili)]">{addressErrors[key]}</p>}
            </div>
          ))}
        </form>
      </Modal>
    </div>
  );
}
