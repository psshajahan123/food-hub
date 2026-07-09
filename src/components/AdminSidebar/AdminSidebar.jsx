import { NavLink } from 'react-router-dom';

const LINKS = [
  { to: '/admin', label: 'Dashboard', icon: '📊', end: true },
  { to: '/admin/restaurants', label: 'Restaurants', icon: '🏪' },
  { to: '/admin/foods', label: 'Foods', icon: '🍜' },
  { to: '/admin/orders', label: 'Orders', icon: '🧾' },
  { to: '/admin/users', label: 'Users', icon: '👥' },
];

/** Left-hand navigation used across every /admin/* page. */
export default function AdminSidebar() {
  return (
    <aside className="w-full shrink-0 border-r border-[var(--color-line)] bg-[var(--color-paper)] md:w-56">
      <nav className="flex gap-1 overflow-x-auto p-3 md:flex-col md:overflow-visible" aria-label="Admin">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? 'bg-[var(--color-teal-soft)] text-[var(--color-teal-dark)]' : 'text-[var(--color-ink-soft)] hover:bg-[var(--color-teal-soft)]'
              }`
            }
          >
            <span aria-hidden="true">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
