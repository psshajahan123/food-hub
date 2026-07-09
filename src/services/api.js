import axios from 'axios';

// All requests go through this instance so we configure the base URL,
// timeout, and interceptors (auth headers, error normalisation) once.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach the logged-in user id (if any) so a real backend could authorize
// requests. json-server ignores unknown headers, so this is safe to keep.
api.interceptors.request.use((config) => {
  try {
    const raw = localStorage.getItem('foodhub_auth_user');
    if (raw) {
      const user = JSON.parse(raw);
      config.headers['X-User-Id'] = user?.id ?? '';
    }
  } catch {
    // ignore malformed storage — request proceeds unauthenticated
  }
  return config;
});

// Normalize errors into a consistent shape so components can rely on
// error.message without knowing about axios internals.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong. Please try again.';
    return Promise.reject({ ...error, message });
  }
);

export default api;
