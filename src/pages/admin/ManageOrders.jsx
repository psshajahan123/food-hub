import { useState } from 'react';
import SEO from '../../components/SEO/SEO';
import { PageLoader } from '../../components/Loader/Loader';
import { useFetch } from '../../hooks/useFetch';
import { useToast } from '../../hooks/useToast';
import { getOrders, updateOrderStatus } from '../../services/orderService';
import { formatCurrency, formatDateTime, orderCode } from '../../utils/formatters';
import { ORDER_STATUS } from '../../utils/constants';

const STATUS_OPTIONS = Object.values(ORDER_STATUS);

/** Admin screen for browsing every order and progressing its delivery status. */
export default function ManageOrders() {
  const { data: orders, loading, refetch } = useFetch(getOrders, []);
  const { showToast } = useToast();
  const [statusFilter, setStatusFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState(null);

  const handleStatusChange = async (id, status) => {
    setUpdatingId(id);
    try {
      await updateOrderStatus(id, status);
      showToast(`Order marked as ${status}`);
      refetch();
    } catch (err) {
      showToast(err.message || 'Update failed', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <PageLoader />;

  const visibleOrders = statusFilter === 'all' ? orders : orders.filter((o) => o.status === statusFilter);
  const sorted = [...visibleOrders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <div>
      <SEO title="Manage Orders" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">Orders</h1>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-[var(--color-line)] p-2 text-sm"
        >
          <option value="all">All statuses</option>
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--color-line)] bg-[var(--color-paper)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--color-line)] text-left text-[var(--color-ink-soft)]">
              <th className="p-3">Order</th>
              <th className="p-3">Restaurant</th>
              <th className="p-3">Placed</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((o) => (
              <tr key={o.id} className="border-b border-[var(--color-line)] last:border-0">
                <td className="p-3 font-mono text-xs">{orderCode(o.id)}</td>
                <td className="p-3">{o.restaurantName}</td>
                <td className="p-3 text-[var(--color-ink-soft)]">{formatDateTime(o.createdAt)}</td>
                <td className="price p-3">{formatCurrency(o.total)}</td>
                <td className="p-3">
                  <select
                    value={o.status}
                    disabled={updatingId === o.id}
                    onChange={(e) => handleStatusChange(o.id, e.target.value)}
                    className="rounded-lg border border-[var(--color-line)] p-1.5 text-xs disabled:opacity-50"
                  >
                    {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
            {sorted.length === 0 && (
              <tr><td colSpan={5} className="p-6 text-center text-[var(--color-ink-soft)]">No orders match this filter.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
