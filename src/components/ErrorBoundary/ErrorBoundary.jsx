import { Component } from 'react';

/**
 * Catches JavaScript errors thrown while rendering the component tree below
 * it, logs them, and shows a friendly fallback instead of a blank white
 * screen. Must be a class component — React has no hook equivalent yet.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // In production this would report to an error-tracking service.
    console.error('FoodHub crashed while rendering:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="container-app py-20 text-center">
            <p className="text-4xl">🧑‍🍳💥</p>
            <h2 className="mt-4 font-display text-2xl font-semibold text-[var(--color-ink)]">
              Something spilled in the kitchen
            </h2>
            <p className="mt-2 text-[var(--color-ink-soft)]">
              We hit an unexpected error rendering this page. Try again, or head back home.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={this.handleReset}
                className="btn-primary rounded-full px-5 py-2.5 text-sm font-medium"
              >
                Try again
              </button>
              <a
                href="/"
                className="rounded-full border-2 border-[var(--color-teal)] px-5 py-2.5 text-sm font-medium text-[var(--color-teal)]"
              >
                Go home
              </a>
            </div>
          </div>
        )
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
