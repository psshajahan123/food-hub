import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from '../components/SEO/SEO';
import Button from '../components/Button/Button';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { validateSignup } from '../utils/validators';

/** Signup page — creates a new account and logs the person straight in. */
export default function Signup() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateSignup(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await register(form);
      showToast('Account created — welcome to FoodHub!');
      navigate('/', { replace: true });
    } catch (err) {
      showToast(err.message || 'Could not create account.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const field = (key, label, type = 'text') => (
    <div>
      <label htmlFor={key} className="mb-1 block text-sm font-medium text-[var(--color-ink)]">{label}</label>
      <input
        id={key}
        type={type}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className="w-full rounded-lg border border-[var(--color-line)] p-2.5 text-sm focus:border-[var(--color-teal)]"
      />
      {errors[key] && <p className="mt-1 text-xs text-[var(--color-chili)]">{errors[key]}</p>}
    </div>
  );

  return (
    <div>
      <SEO title="Sign up" />
      <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">Create your account</h1>
      <p className="mt-1 text-sm text-[var(--color-ink-soft)]">Order in under a minute, every time.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {field('name', 'Full name')}
        {field('email', 'Email', 'email')}
        {field('password', 'Password', 'password')}
        {field('confirmPassword', 'Confirm password', 'password')}
        <Button type="submit" fullWidth loading={submitting}>Create account</Button>
      </form>

      <p className="mt-5 text-center text-sm text-[var(--color-ink-soft)]">
        Already have an account? <Link to="/login" className="text-[var(--color-teal)] underline">Log in</Link>
      </p>
    </div>
  );
}
