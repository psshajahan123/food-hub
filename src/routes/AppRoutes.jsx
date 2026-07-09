import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';
import AdminLayout from '../layouts/AdminLayout';
import { ProtectedRoute, AdminRoute } from '../components/ProtectedRoute/ProtectedRoute';
import { PageLoader } from '../components/Loader/Loader';
import ErrorBoundary from '../components/ErrorBoundary/ErrorBoundary';

// Every page is lazy-loaded so the initial bundle only ships what the
// first paint needs — React.lazy + Suspense gives us route-level code
// splitting for free with Vite.
const Home = lazy(() => import('../pages/Home'));
const Restaurants = lazy(() => import('../pages/Restaurants'));
const RestaurantDetails = lazy(() => import('../pages/RestaurantDetails'));
const FoodMenu = lazy(() => import('../pages/FoodMenu'));
const Cart = lazy(() => import('../pages/Cart'));
const Checkout = lazy(() => import('../pages/Checkout'));
const OrderSuccess = lazy(() => import('../pages/OrderSuccess'));
const Orders = lazy(() => import('../pages/Orders'));
const Login = lazy(() => import('../pages/Login'));
const Signup = lazy(() => import('../pages/Signup'));
const Profile = lazy(() => import('../pages/Profile'));
const NotFound = lazy(() => import('../pages/NotFound'));

const Dashboard = lazy(() => import('../pages/admin/Dashboard'));
const ManageRestaurants = lazy(() => import('../pages/admin/ManageRestaurants'));
const ManageFoods = lazy(() => import('../pages/admin/ManageFoods'));
const ManageOrders = lazy(() => import('../pages/admin/ManageOrders'));
const ManageUsers = lazy(() => import('../pages/admin/ManageUsers'));

/** Wraps a route element with the page-level Suspense fallback and an error boundary. */
function withSuspense(element) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageLoader />}>{element}</Suspense>
    </ErrorBoundary>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public / customer-facing pages, wrapped in the navbar + footer shell */}
      <Route element={<MainLayout />}>
        <Route path="/" element={withSuspense(<Home />)} />
        <Route path="/restaurants" element={withSuspense(<Restaurants />)} />
        <Route path="/restaurants/:id" element={withSuspense(<RestaurantDetails />)} />
        <Route path="/restaurants/:id/menu" element={withSuspense(<FoodMenu />)} />
        <Route path="/cart" element={withSuspense(<Cart />)} />

        {/* Everything below requires a signed-in user */}
        <Route element={<ProtectedRoute />}>
          <Route path="/checkout" element={withSuspense(<Checkout />)} />
          <Route path="/order-success/:orderId" element={withSuspense(<OrderSuccess />)} />
          <Route path="/orders" element={withSuspense(<Orders />)} />
          <Route path="/profile" element={withSuspense(<Profile />)} />
        </Route>
      </Route>

      {/* Auth pages get a focused, chrome-free layout */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={withSuspense(<Login />)} />
        <Route path="/signup" element={withSuspense(<Signup />)} />
      </Route>

      {/* Admin dashboard — requires role === 'admin' */}
      <Route path="/admin" element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={withSuspense(<Dashboard />)} />
          <Route path="restaurants" element={withSuspense(<ManageRestaurants />)} />
          <Route path="foods" element={withSuspense(<ManageFoods />)} />
          <Route path="orders" element={withSuspense(<ManageOrders />)} />
          <Route path="users" element={withSuspense(<ManageUsers />)} />
        </Route>
      </Route>

      <Route path="*" element={withSuspense(<NotFound />)} />
    </Routes>
  );
}
