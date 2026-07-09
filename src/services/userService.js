import api from './api';

export async function getUsers() {
  const { data } = await api.get('/users');
  return data.map(({ password: _password, ...rest }) => rest);
}

export async function deleteUser(id) {
  await api.delete(`/users/${id}`);
  return id;
}

export async function updateUserRole(id, role) {
  const { data } = await api.patch(`/users/${id}`, { role });
  const { password: _password, ...rest } = data;
  return rest;
}
