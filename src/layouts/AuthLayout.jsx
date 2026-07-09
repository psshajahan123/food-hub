import { NavLink, Outlet } from 'react-router-dom';

/** Centered card layout for auth pages — no navbar clutter during sign-in/up. */
export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--color-teal-soft)] px-4 py-10">
      <div className="w-full max-w-md">
        <NavLink to="/" className="mb-6 flex items-center justify-center gap-2 font-display text-2xl font-bold text-[var(--color-teal-dark)]">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-teal)] font-mono text-sm text-[var(--color-mango)]">
            FH
          </span>
          FoodHub
        </NavLink>
        <div className="ticket p-6 sm:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
