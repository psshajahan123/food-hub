import api from './api';

export async function getRestaurants(params = {}) {
  const { data } = await api.get('/restaurants', { params });
  return data;
}

export async function getRestaurantById(id) {
  const { data } = await api.get(`/restaurants/${id}`);
  return data;
}

export async function createRestaurant(payload) {
  const { data } = await api.post('/restaurants', payload);
  return data;
}

export async function updateRestaurant(id, payload) {
  const { data } = await api.patch(`/restaurants/${id}`, payload);
  return data;
}

export async function deleteRestaurant(id) {
  await api.delete(`/restaurants/${id}`);
  return id;
}

export async function addReview(restaurantId, review) {
  const restaurant = await getRestaurantById(restaurantId);
  const reviews = [...(restaurant.reviews || []), review];
  const ratingCount = (restaurant.ratingCount || 0) + 1;
  const rating =
    ((restaurant.rating || 0) * (restaurant.ratingCount || 0) + review.rating) / ratingCount;
  return updateRestaurant(restaurantId, { reviews, ratingCount, rating: Number(rating.toFixed(2)) });
}
