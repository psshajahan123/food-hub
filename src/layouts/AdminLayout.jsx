import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import AdminSidebar from '../components/AdminSidebar/AdminSidebar';

/** Shell for every /admin/* route: reuses the main navbar, adds a sidebar. */
export default function AdminLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex flex-1 flex-col md:flex-row">
        <AdminSidebar />
        <main className="flex-1 bg-[var(--color-cream)] p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
