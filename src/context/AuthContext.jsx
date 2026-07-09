import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import * as authService from '../services/authService';
import { STORAGE_KEYS } from '../utils/constants';

export const AuthContext = createContext(null);

/**
 * Provides the logged-in user (or null) plus login/register/logout/update
 * actions to the whole app. Session is persisted to localStorage so a
 * refresh doesn't log the user out.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true while we read localStorage on boot

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
    } finally {
      setLoading(false);
    }
  }, []);

  const persist = useCallback((nextUser) => {
    setUser(nextUser);
    if (nextUser) localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(nextUser));
    else localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
  }, []);

  const login = useCallback(async (credentials) => {
    const loggedInUser = await authService.login(credentials);
    persist(loggedInUser);
    return loggedInUser;
  }, [persist]);

  const register = useCallback(async (details) => {
    const newUser = await authService.register(details);
    persist(newUser);
    return newUser;
  }, [persist]);

  const logout = useCallback(() => {
    persist(null);
  }, [persist]);

  const updateUser = useCallback(async (updates) => {
    const updated = await authService.updateProfile(user.id, updates);
    persist(updated);
    return updated;
  }, [user, persist]);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
      updateUser,
    }),
    [user, loading, login, register, logout, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
