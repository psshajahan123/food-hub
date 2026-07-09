import { useState } from 'react';
import SEO from '../../components/SEO/SEO';
import Button from '../../components/Button/Button';
import Modal from '../../components/Modal/Modal';
import { PageLoader } from '../../components/Loader/Loader';
import { useFetch } from '../../hooks/useFetch';
import { useToast } from '../../hooks/useToast';
import { getRestaurants, createRestaurant, updateRestaurant, deleteRestaurant } from '../../services/restaurantService';
import { RatingStamp } from '../../components/StarRating/StarRating';

const BLANK_FORM = {
  name: '', cuisine: '', deliveryTimeMins: 30, deliveryFee: 25, minOrder: 150,
  priceForTwo: 400, image: '', banner: '', address: '', isOpen: true,
};

/** Admin CRUD screen for restaurants, backed directly by the mock API. */
export default function ManageRestaurants() {
  const { data: restaurants, loading, refetch } = useFetch(getRestaurants, []);
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(BLANK_FORM);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm(BLANK_FORM);
    setModalOpen(true);
  };

  const openEdit = (r) => {
    setEditingId(r.id);
    setForm({ ...r, cuisine: r.cuisine.join(', ') });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      cuisine: form.cuisine.split(',').map((c) => c.trim()).filter(Boolean),
      deliveryTimeMins: Number(form.deliveryTimeMins),
      deliveryFee: Number(form.deliveryFee),
      minOrder: Number(form.minOrder),
      priceForTwo: Number(form.priceForTwo),
      rating: form.rating ?? 4.0,
      ratingCount: form.ratingCount ?? 0,
      reviews: form.reviews ?? [],
    };
    try {
      if (editingId) await updateRestaurant(editingId, payload);
      else await createRestaurant(payload);
      showToast(editingId ? 'Restaurant updated' : 'Restaurant added');
      setModalOpen(false);
      refetch();
    } catch (err) {
      showToast(err.message || 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this restaurant? This cannot be undone.')) return;
    try {
      await deleteRestaurant(id);
      showToast('Restaurant deleted');
      refetch();
    } catch (err) {
      showToast(err.message || 'Delete failed', 'error');
    }
  };

  if (loading) return <PageLoader />;

  return (
    <div>
      <SEO title="Manage Restaurants" />
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">Restaurants</h1>
        <Button onClick={openCreate}>+ Add restaurant</Button>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--color-line)] bg-[var(--color-paper)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--color-line)] text-left text-[var(--color-ink-soft)]">
              <th className="p-3">Name</th>
              <th className="p-3">Cuisine</th>
              <th className="p-3">Rating</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {restaurants.map((r) => (
              <tr key={r.id} className="border-b border-[var(--color-line)] last:border-0">
                <td className="p-3 font-medium">{r.name}</td>
                <td className="p-3 text-[var(--color-ink-soft)]">{r.cuisine.join(', ')}</td>
                <td className="p-3"><RatingStamp rating={r.rating} /></td>
                <td className="p-3">
                  <span className={r.isOpen ? 'text-[var(--color-teal)]' : 'text-[var(--color-chili)]'}>
                    {r.isOpen ? 'Open' : 'Closed'}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex gap-3">
                    <button onClick={() => openEdit(r)} className="text-[var(--color-teal)] underline">Edit</button>
                    <button onClick={() => handleDelete(r.id)} className="text-[var(--color-chili)] underline">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit restaurant' : 'Add restaurant'}
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} loading={saving}>Save</Button>
          </>
        }
      >
        <form onSubmit={handleSave} className="space-y-3">
          <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" required />
          <input placeholder="Cuisine (comma separated)" value={form.cuisine} onChange={(e) => setForm({ ...form, cuisine: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" required />
          <input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" />
          <div className="grid grid-cols-2 gap-3">
            <input type="number" placeholder="Delivery time (mins)" value={form.deliveryTimeMins} onChange={(e) => setForm({ ...form, deliveryTimeMins: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" />
            <input type="number" placeholder="Delivery fee" value={form.deliveryFee} onChange={(e) => setForm({ ...form, deliveryFee: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" />
            <input type="number" placeholder="Min order" value={form.minOrder} onChange={(e) => setForm({ ...form, minOrder: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" />
            <input type="number" placeholder="Price for two" value={form.priceForTwo} onChange={(e) => setForm({ ...form, priceForTwo: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" />
          </div>
          <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" />
          <input placeholder="Banner image URL" value={form.banner} onChange={(e) => setForm({ ...form, banner: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.isOpen} onChange={(e) => setForm({ ...form, isOpen: e.target.checked })} />
            Currently open
          </label>
        </form>
      </Modal>
    </div>
  );
}
