import { NavLink } from 'react-router-dom';

/** Global footer — link columns plus the required "Developed by Shajahan" credit. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-[var(--color-line)] bg-[var(--color-paper)]">
      {/* Perforated strip echoing the ticket motif, tears the page from the footer */}
      <div className="perf-edge" aria-hidden="true" />

      <div className="container-app grid grid-cols-2 gap-8 py-10 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <div className="flex items-center gap-2 font-display text-lg font-bold text-[var(--color-teal-dark)]">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-teal)] font-mono text-xs text-[var(--color-mango)]">
              FH
            </span>
            FoodHub
          </div>
          <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
            Order food you&rsquo;ll actually crave, from kitchens near you.
          </p>
        </div>

        <div>
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-soft)]">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><NavLink to="/" className="hover:text-[var(--color-teal)]">Home</NavLink></li>
            <li><NavLink to="/restaurants" className="hover:text-[var(--color-teal)]">Restaurants</NavLink></li>
            <li><NavLink to="/orders" className="hover:text-[var(--color-teal)]">My Orders</NavLink></li>
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-soft)]">Account</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><NavLink to="/profile" className="hover:text-[var(--color-teal)]">Profile</NavLink></li>
            <li><NavLink to="/login" className="hover:text-[var(--color-teal)]">Login</NavLink></li>
            <li><NavLink to="/signup" className="hover:text-[var(--color-teal)]">Sign up</NavLink></li>
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-soft)]">Company</h3>
          <ul className="mt-3 space-y-2 text-sm text-[var(--color-ink-soft)]">
            <li>Kochi, Kerala, India</li>
            <li>support@foodhub.dev</li>
          </ul>
        </div>
      </div>

      <div className="container-app flex flex-col items-center justify-between gap-2 border-t border-[var(--color-line)] py-5 text-xs text-[var(--color-ink-soft)] sm:flex-row">
        <span>© {year} FoodHub. All rights reserved.</span>
        <span className="font-mono">
          Developed by <span className="font-semibold text-[var(--color-teal-dark)]">Shajahan</span>
        </span>
      </div>
    </footer>
  );
}
