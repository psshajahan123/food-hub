import { useMemo } from 'react';
import SEO from '../../components/SEO/SEO';
import { PageLoader } from '../../components/Loader/Loader';
import { useFetch } from '../../hooks/useFetch';
import { getRestaurants } from '../../services/restaurantService';
import { getFoods } from '../../services/foodService';
import { getOrders } from '../../services/orderService';
import { getUsers } from '../../services/userService';
import { formatCurrency } from '../../utils/formatters';

function StatCard({ label, value, icon }) {
  return (
    <div className="ticket p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wide text-[var(--color-ink-soft)]">{label}</span>
        <span aria-hidden="true">{icon}</span>
      </div>
      <p className="mt-2 font-display text-3xl font-bold text-[var(--color-ink)]">{value}</p>
    </div>
  );
}

/** Landing page for /admin — a quick pulse-check on the whole platform. */
export default function Dashboard() {
  const { data: restaurants, loading: l1 } = useFetch(getRestaurants, []);
  const { data: foods, loading: l2 } = useFetch(getFoods, []);
  const { data: orders, loading: l3 } = useFetch(getOrders, []);
  const { data: users, loading: l4 } = useFetch(getUsers, []);

  const loading = l1 || l2 || l3 || l4;
  const revenue = useMemo(() => (orders || []).reduce((sum, o) => sum + (o.total || 0), 0), [orders]);

  if (loading) return <PageLoader />;

  return (
    <div>
      <SEO title="Admin Dashboard" />
      <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">Dashboard</h1>
      <p className="mt-1 text-sm text-[var(--color-ink-soft)]">A quick pulse-check on FoodHub.</p>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Restaurants" value={restaurants.length} icon="🏪" />
        <StatCard label="Foods" value={foods.length} icon="🍜" />
        <StatCard label="Orders" value={orders.length} icon="🧾" />
        <StatCard label="Users" value={users.length} icon="👥" />
      </div>

      <div className="mt-5 ticket p-5">
        <p className="font-mono text-xs uppercase tracking-wide text-[var(--color-ink-soft)]">Total revenue</p>
        <p className="mt-2 font-display text-3xl font-bold text-[var(--color-teal-dark)]">{formatCurrency(revenue)}</p>
      </div>

      <div className="mt-5 ticket p-5">
        <h2 className="font-display text-lg font-semibold text-[var(--color-ink)]">Latest orders</h2>
        <div className="mt-3 divide-y divide-dashed divide-[var(--color-line)]">
          {orders.slice(-5).reverse().map((o) => (
            <div key={o.id} className="flex justify-between py-2 text-sm">
              <span>{o.restaurantName}</span>
              <span className="font-mono">{formatCurrency(o.total)}</span>
              <span className="text-[var(--color-ink-soft)]">{o.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
