import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import SEO from '../components/SEO/SEO';
import Button from '../components/Button/Button';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { validateLogin } from '../utils/validators';

/** Login page — redirects back to wherever the person was headed (e.g. /checkout). */
export default function Login() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const destination = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateLogin(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await login(form);
      showToast('Welcome back!');
      navigate(destination, { replace: true });
    } catch (err) {
      showToast(err.message || 'Login failed.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <SEO title="Log in" />
      <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">Welcome back</h1>
      <p className="mt-1 text-sm text-[var(--color-ink-soft)]">Log in to reorder your favorites.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-[var(--color-ink)]">Email</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm focus:border-[var(--color-teal)]"
            placeholder="you@example.com"
          />
          {errors.email && <p className="mt-1 text-xs text-[var(--color-chili)]">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium text-[var(--color-ink)]">Password</label>
          <input
            id="password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm focus:border-[var(--color-teal)]"
            placeholder="••••••••"
          />
          {errors.password && <p className="mt-1 text-xs text-[var(--color-chili)]">{errors.password}</p>}
        </div>
        <Button type="submit" fullWidth loading={submitting}>Log in</Button>
      </form>

      <p className="mt-5 rounded-lg bg-[var(--color-teal-soft)] p-3 text-center text-xs text-[var(--color-ink-soft)]">
        Demo accounts — user: <span className="font-mono">aisha@example.com / password123</span><br />
        admin: <span className="font-mono">admin@foodhub.dev / admin123</span>
      </p>

      <p className="mt-5 text-center text-sm text-[var(--color-ink-soft)]">
        New to FoodHub? <Link to="/signup" className="text-[var(--color-teal)] underline">Create an account</Link>
      </p>
    </div>
  );
}
