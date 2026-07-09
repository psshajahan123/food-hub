import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO/SEO';
import Button from '../components/Button/Button';
import EmptyState from '../components/EmptyState/EmptyState';
import { PageLoader } from '../components/Loader/Loader';
import { useFetch } from '../hooks/useFetch';
import { useAuth } from '../hooks/useAuth';
import { getOrdersByUser } from '../services/orderService';
import { formatCurrency, formatDateTime, orderCode } from '../utils/formatters';
import { ORDER_STATUS } from '../utils/constants';

const STATUS_TONE = {
  [ORDER_STATUS.PLACED]: 'text-[var(--color-mango-dark)]',
  [ORDER_STATUS.PREPARING]: 'text-[var(--color-mango-dark)]',
  [ORDER_STATUS.OUT_FOR_DELIVERY]: 'text-[var(--color-teal)]',
  [ORDER_STATUS.DELIVERED]: 'text-[var(--color-teal-dark)]',
  [ORDER_STATUS.CANCELLED]: 'text-[var(--color-chili)]',
};

/** Shows every order the signed-in user has placed, newest first. */
export default function Orders() {
  const { user } = useAuth();
  const { data: orders, loading, error } = useFetch(() => getOrdersByUser(user.id), [user.id]);
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="container-app max-w-3xl py-8">
      <SEO title="Your orders" />
      <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">Your orders</h1>

      {loading && <PageLoader />}
      {error && <EmptyState icon="⚠️" title="Couldn't load orders" description={error} />}

      {!loading && !error && (orders || []).length === 0 && (
        <EmptyState
          icon="🧾"
          title="No orders yet"
          description="Once you place an order, it'll show up here."
          action={<Link to="/restaurants"><Button>Browse restaurants</Button></Link>}
        />
      )}

      <div className="mt-6 space-y-4">
        {(orders || []).map((order) => {
          const isExpanded = expandedId === order.id;
          return (
            <div key={order.id} className="ticket overflow-hidden">
              <button
                onClick={() => setExpandedId(isExpanded ? null : order.id)}
                aria-expanded={isExpanded}
                className="flex w-full items-center justify-between gap-4 p-5 text-left"
              >
                <div>
                  <p className="font-medium text-[var(--color-ink)]">{order.restaurantName}</p>
                  <p className="font-mono text-xs text-[var(--color-ink-soft)]">
                    {orderCode(order.id)} · {formatDateTime(order.createdAt)}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${STATUS_TONE[order.status] || ''}`}>{order.status}</p>
                  <p className="price text-sm">{formatCurrency(order.total)}</p>
                </div>
              </button>

              {isExpanded && (
                <div className="border-t border-dashed border-[var(--color-line)] p-5">
                  <div className="divide-y divide-dashed divide-[var(--color-line)]">
                    {order.items.map((item) => (
                      <div key={item.foodId} className="flex justify-between py-2 text-sm">
                        <span>{item.qty} × {item.name}</span>
                        <span className="price">{formatCurrency(item.price * item.qty)}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-[var(--color-ink-soft)]">
                    Delivered to {order.address} · Paid via {order.paymentMethod}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
