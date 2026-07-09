import { Link } from 'react-router-dom';
import SEO from '../components/SEO/SEO';
import Button from '../components/Button/Button';

/** Catch-all route for unmatched URLs. */
export default function NotFound() {
  return (
    <div className="container-app flex min-h-[70vh] flex-col items-center justify-center text-center">
      <SEO title="Page not found" />
      <p className="stamp text-lg text-[var(--color-chili)]">VOID</p>
      <h1 className="mt-4 font-display text-4xl font-bold text-[var(--color-ink)]">404</h1>
      <p className="mt-2 max-w-sm text-[var(--color-ink-soft)]">
        This order ticket doesn&rsquo;t exist. The page you&rsquo;re looking for may have moved or been taken off the menu.
      </p>
      <Link to="/" className="mt-6">
        <Button>Back to Home</Button>
      </Link>
    </div>
  );
}
