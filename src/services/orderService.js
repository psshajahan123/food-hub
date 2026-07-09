import api from './api';

export async function getOrders(params = {}) {
  const { data } = await api.get('/orders', { params });
  return data;
}

export async function getOrdersByUser(userId) {
  // json-server v1 sorts descending via a "-" prefix on the field name
  // (there's no separate _order param like older json-server versions).
  const { data } = await api.get('/orders', { params: { userId, _sort: '-createdAt' } });
  return data;
}

export async function getOrderById(id) {
  const { data } = await api.get(`/orders/${id}`);
  return data;
}

export async function createOrder(payload) {
  const { data } = await api.post('/orders', { ...payload, createdAt: new Date().toISOString() });
  return data;
}

export async function updateOrderStatus(id, status) {
  const { data } = await api.patch(`/orders/${id}`, { status });
  return data;
}
