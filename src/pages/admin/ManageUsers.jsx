import SEO from '../../components/SEO/SEO';
import { PageLoader } from '../../components/Loader/Loader';
import { useFetch } from '../../hooks/useFetch';
import { useToast } from '../../hooks/useToast';
import { useAuth } from '../../hooks/useAuth';
import { getUsers, deleteUser, updateUserRole } from '../../services/userService';

/** Admin screen for managing platform users — promote to admin or remove an account. */
export default function ManageUsers() {
  const { data: users, loading, refetch } = useFetch(getUsers, []);
  const { showToast } = useToast();
  const { user: currentUser } = useAuth();

  const handleRoleToggle = async (u) => {
    const nextRole = u.role === 'admin' ? 'user' : 'admin';
    try {
      await updateUserRole(u.id, nextRole);
      showToast(`${u.name} is now ${nextRole === 'admin' ? 'an admin' : 'a regular user'}`);
      refetch();
    } catch (err) {
      showToast(err.message || 'Update failed', 'error');
    }
  };

  const handleDelete = async (u) => {
    if (u.id === currentUser?.id) {
      showToast('You can\u2019t delete your own account.', 'error');
      return;
    }
    if (!window.confirm(`Remove ${u.name}'s account? This cannot be undone.`)) return;
    try {
      await deleteUser(u.id);
      showToast('User removed');
      refetch();
    } catch (err) {
      showToast(err.message || 'Delete failed', 'error');
    }
  };

  if (loading) return <PageLoader />;

  return (
    <div>
      <SEO title="Manage Users" />
      <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">Users</h1>
      <p className="mt-1 text-sm text-[var(--color-ink-soft)]">{users.length} registered accounts.</p>

      <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--color-line)] bg-[var(--color-paper)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--color-line)] text-left text-[var(--color-ink-soft)]">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-[var(--color-line)] last:border-0">
                <td className="p-3 font-medium">{u.name}</td>
                <td className="p-3 text-[var(--color-ink-soft)]">{u.email}</td>
                <td className="p-3">
                  <span className={u.role === 'admin' ? 'stamp text-[var(--color-mango-dark)]' : 'text-[var(--color-ink-soft)]'}>
                    {u.role}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex gap-3">
                    <button onClick={() => handleRoleToggle(u)} className="text-[var(--color-teal)] underline">
                      {u.role === 'admin' ? 'Revoke admin' : 'Make admin'}
                    </button>
                    <button onClick={() => handleDelete(u)} className="text-[var(--color-chili)] underline">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
