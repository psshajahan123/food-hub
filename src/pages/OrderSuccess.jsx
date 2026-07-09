import { useParams, Link } from 'react-router-dom';
import SEO from '../components/SEO/SEO';
import Button from '../components/Button/Button';
import { PageLoader } from '../components/Loader/Loader';
import EmptyState from '../components/EmptyState/EmptyState';
import { useFetch } from '../hooks/useFetch';
import { getOrderById } from '../services/orderService';
import { formatCurrency, orderCode, formatDateTime } from '../utils/formatters';

/** Confirmation screen shown right after an order is placed — a printed receipt. */
export default function OrderSuccess() {
  const { orderId } = useParams();
  const { data: order, loading, error } = useFetch(() => getOrderById(orderId), [orderId]);

  if (loading) return <PageLoader />;
  if (error || !order) {
    return (
      <div className="container-app py-16">
        <EmptyState icon="⚠️" title="Order not found" description={error} action={<Link to="/"><Button>Go home</Button></Link>} />
      </div>
    );
  }

  return (
    <div className="container-app max-w-md py-12">
      <SEO title="Order placed" />
      <div className="text-center">
        <span className="text-5xl" aria-hidden="true">✅</span>
        <h1 className="mt-3 font-display text-2xl font-bold text-[var(--color-ink)]">Order placed!</h1>
        <p className="mt-1 text-sm text-[var(--color-ink-soft)]">
          {order.restaurantName} is preparing your food.
        </p>
      </div>

      <div className="ticket mt-6 overflow-hidden">
        <div className="perf-edge" aria-hidden="true" />
        <div className="space-y-1 p-5 text-center">
          <p className="font-mono text-xs text-[var(--color-ink-soft)]">ORDER CODE</p>
          <p className="font-mono text-lg font-semibold text-[var(--color-teal-dark)]">{orderCode(order.id)}</p>
          <p className="text-xs text-[var(--color-ink-soft)]">{formatDateTime(order.createdAt)}</p>
        </div>
        <div className="divide-y divide-dashed divide-[var(--color-line)] px-5">
          {order.items.map((item) => (
            <div key={item.foodId} className="flex justify-between py-2 text-sm">
              <span>{item.qty} × {item.name}</span>
              <span className="price">{formatCurrency(item.price * item.qty)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-[var(--color-line)] p-5 font-mono text-sm">
          <div className="flex justify-between font-semibold text-[var(--color-ink)]"><span>Total paid</span><span>{formatCurrency(order.total)}</span></div>
          <p className="mt-2 text-xs text-[var(--color-ink-soft)]">Paid via {order.paymentMethod} · Delivering to {order.address}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link to="/orders" className="flex-1"><Button fullWidth variant="outline">Track this order</Button></Link>
        <Link to="/restaurants" className="flex-1"><Button fullWidth>Order more food</Button></Link>
      </div>
    </div>
  );
}
