import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import ToastContainer from './components/Toast/Toast';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import AppRoutes from './routes/AppRoutes';

/**
 * Composition root: every context provider the app needs, in the order
 * that makes sense (Toast is used by Auth/Cart actions, so it wraps them).
 * ErrorBoundary sits at the very top so a crash anywhere still renders our
 * fallback instead of a blank screen.
 */
function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <BrowserRouter>
          <ToastProvider>
            <AuthProvider>
              <CartProvider>
                <AppRoutes />
                <ToastContainer />
              </CartProvider>
            </AuthProvider>
          </ToastProvider>
        </BrowserRouter>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
