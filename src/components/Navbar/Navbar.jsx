import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/restaurants', label: 'Restaurants' },
  { to: '/orders', label: 'Orders' },
];

function NavItem({ to, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `rounded-full px-3 py-2 text-sm font-medium transition-colors ${
          isActive ? 'bg-[var(--color-teal-soft)] text-[var(--color-teal-dark)]' : 'text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
        }`
      }
    >
      {label}
    </NavLink>
  );
}

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  const closeMobileMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[var(--color-cream)]/95 backdrop-blur">
      <div className="container-app flex h-16 items-center justify-between gap-4">
        {/* Logo — ticket-punch mark next to the wordmark */}
        <NavLink to="/" className="flex items-center gap-2 font-display text-xl font-bold text-[var(--color-teal-dark)]">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-teal)] font-mono text-sm text-[var(--color-mango)]">
            FH
          </span>
          FoodHub
        </NavLink>

        {/* Desktop nav links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <NavItem key={link.to} {...link} />
          ))}
          {isAdmin && <NavItem to="/admin" label="Admin" />}
        </nav>

        <div className="flex items-center gap-3">
          {/* Cart button with item-count badge */}
          <NavLink to="/cart" aria-label="View cart" className="relative rounded-full p-2 hover:bg-[var(--color-teal-soft)]">
            <span className="text-xl" aria-hidden="true">🧾</span>
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-chili)] px-1 font-mono text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </NavLink>

          {/* Auth area */}
          {isAuthenticated ? (
            <div className="relative hidden md:block">
              <button
                onClick={() => setUserMenuOpen((o) => !o)}
                className="flex items-center gap-2 rounded-full border border-[var(--color-line)] px-3 py-1.5 text-sm font-medium hover:bg-[var(--color-teal-soft)]"
                aria-haspopup="menu"
                aria-expanded={userMenuOpen}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-mango)] text-xs font-bold text-[var(--color-ink)]">
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                </span>
                {user?.name?.split(' ')[0]}
              </button>
              {userMenuOpen && (
                <div role="menu" className="ticket absolute right-0 mt-2 w-44 overflow-hidden py-1 text-sm">
                  <NavLink onClick={() => setUserMenuOpen(false)} to="/profile" role="menuitem" className="block px-4 py-2 hover:bg-[var(--color-teal-soft)]">
                    My Profile
                  </NavLink>
                  <NavLink onClick={() => setUserMenuOpen(false)} to="/orders" role="menuitem" className="block px-4 py-2 hover:bg-[var(--color-teal-soft)]">
                    My Orders
                  </NavLink>
                  <button onClick={handleLogout} role="menuitem" className="block w-full px-4 py-2 text-left text-[var(--color-chili)] hover:bg-[var(--color-teal-soft)]">
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <NavLink to="/login" className="btn-primary hidden rounded-full px-4 py-2 text-sm font-medium md:inline-block">
              Login
            </NavLink>
          )}

          {/* Mobile hamburger */}
          <button
            className="rounded-full p-2 hover:bg-[var(--color-teal-soft)] md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="text-xl">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div className="border-t border-[var(--color-line)] bg-[var(--color-cream)] md:hidden">
          <nav className="container-app flex flex-col gap-1 py-3" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <NavItem key={link.to} {...link} onClick={closeMobileMenu} />
            ))}
            {isAdmin && <NavItem to="/admin" label="Admin" onClick={closeMobileMenu} />}
            {isAuthenticated ? (
              <>
                <NavItem to="/profile" label="My Profile" onClick={closeMobileMenu} />
                <button onClick={handleLogout} className="rounded-full px-3 py-2 text-left text-sm font-medium text-[var(--color-chili)]">
                  Logout
                </button>
              </>
            ) : (
              <NavItem to="/login" label="Login" onClick={closeMobileMenu} />
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
