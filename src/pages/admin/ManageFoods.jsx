import { useState } from 'react';
import SEO from '../../components/SEO/SEO';
import Button from '../../components/Button/Button';
import Modal from '../../components/Modal/Modal';
import { PageLoader } from '../../components/Loader/Loader';
import { useFetch } from '../../hooks/useFetch';
import { useToast } from '../../hooks/useToast';
import { getFoods, createFood, updateFood, deleteFood } from '../../services/foodService';
import { getRestaurants } from '../../services/restaurantService';
import { formatCurrency } from '../../utils/formatters';

const BLANK_FORM = {
  name: '', restaurantId: '', category: '', price: 100, isVeg: true, popular: false, description: '', image: '',
};

/** Admin CRUD screen for menu items, scoped by restaurant. */
export default function ManageFoods() {
  const { data: foods, loading: loadingFoods, refetch } = useFetch(getFoods, []);
  const { data: restaurants, loading: loadingRestaurants } = useFetch(getRestaurants, []);
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(BLANK_FORM);
  const [saving, setSaving] = useState(false);
  const [filterRestaurant, setFilterRestaurant] = useState('all');

  const restaurantName = (id) => restaurants?.find((r) => r.id === id)?.name || 'Unknown';

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...BLANK_FORM, restaurantId: restaurants?.[0]?.id || '' });
    setModalOpen(true);
  };

  const openEdit = (f) => {
    setEditingId(f.id);
    setForm(f);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = { ...form, price: Number(form.price) };
    try {
      if (editingId) await updateFood(editingId, payload);
      else await createFood(payload);
      showToast(editingId ? 'Food updated' : 'Food added');
      setModalOpen(false);
      refetch();
    } catch (err) {
      showToast(err.message || 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this menu item? This cannot be undone.')) return;
    try {
      await deleteFood(id);
      showToast('Food deleted');
      refetch();
    } catch (err) {
      showToast(err.message || 'Delete failed', 'error');
    }
  };

  if (loadingFoods || loadingRestaurants) return <PageLoader />;

  const visibleFoods = filterRestaurant === 'all' ? foods : foods.filter((f) => f.restaurantId === filterRestaurant);

  return (
    <div>
      <SEO title="Manage Foods" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">Foods</h1>
        <div className="flex gap-3">
          <select
            value={filterRestaurant}
            onChange={(e) => setFilterRestaurant(e.target.value)}
            className="rounded-lg border border-[var(--color-line)] p-2 text-sm"
          >
            <option value="all">All restaurants</option>
            {restaurants.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <Button onClick={openCreate}>+ Add food</Button>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--color-line)] bg-[var(--color-paper)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--color-line)] text-left text-[var(--color-ink-soft)]">
              <th className="p-3">Name</th>
              <th className="p-3">Restaurant</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Type</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleFoods.map((f) => (
              <tr key={f.id} className="border-b border-[var(--color-line)] last:border-0">
                <td className="p-3 font-medium">{f.name}</td>
                <td className="p-3 text-[var(--color-ink-soft)]">{restaurantName(f.restaurantId)}</td>
                <td className="p-3 text-[var(--color-ink-soft)]">{f.category}</td>
                <td className="price p-3">{formatCurrency(f.price)}</td>
                <td className="p-3">
                  <span className={f.isVeg ? 'text-[var(--color-teal)]' : 'text-[var(--color-chili)]'}>
                    {f.isVeg ? 'Veg' : 'Non-veg'}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex gap-3">
                    <button onClick={() => openEdit(f)} className="text-[var(--color-teal)] underline">Edit</button>
                    <button onClick={() => handleDelete(f.id)} className="text-[var(--color-chili)] underline">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {visibleFoods.length === 0 && (
              <tr><td colSpan={6} className="p-6 text-center text-[var(--color-ink-soft)]">No menu items found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit food' : 'Add food'}
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} loading={saving}>Save</Button>
          </>
        }
      >
        <form onSubmit={handleSave} className="space-y-3">
          <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" required />
          <select value={form.restaurantId} onChange={(e) => setForm({ ...form, restaurantId: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" required>
            <option value="" disabled>Select restaurant</option>
            {restaurants.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" required />
            <input type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" required />
          </div>
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" rows={2} />
          <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm" />
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isVeg} onChange={(e) => setForm({ ...form, isVeg: e.target.checked })} />
              Vegetarian
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.popular} onChange={(e) => setForm({ ...form, popular: e.target.checked })} />
              Mark as popular
            </label>
          </div>
        </form>
      </Modal>
    </div>
  );
}
