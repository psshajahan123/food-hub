import api from './api';

// json-server has no real auth, so "login" is a lookup by email+password
// and "register" is a plain POST /users. This mirrors what a real API
// would expose, so swapping in a real backend later only touches this file.

export async function login({ email, password }) {
  const { data } = await api.get('/users', { params: { email } });
  const user = data[0];
  if (!user || user.password !== password) {
    throw new Error('Invalid email or password.');
  }
  const { password: _pw, ...safeUser } = user;
  return safeUser;
}

export async function register({ name, email, password, phone }) {
  const { data: existing } = await api.get('/users', { params: { email } });
  if (existing.length > 0) {
    throw new Error('An account with this email already exists.');
  }
  const { data: created } = await api.post('/users', {
    name,
    email,
    password,
    phone: phone || '',
    role: 'user',
    addresses: [],
  });
  const { password: _pw, ...safeUser } = created;
  return safeUser;
}

export async function updateProfile(userId, updates) {
  const { data } = await api.patch(`/users/${userId}`, updates);
  const { password: _pw, ...safeUser } = data;
  return safeUser;
}

export async function getUserById(userId) {
  const { data } = await api.get(`/users/${userId}`);
  const { password: _pw, ...safeUser } = data;
  return safeUser;
}
