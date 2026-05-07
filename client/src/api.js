import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginUser = (data) => api.post('/auth/login', data);
export const registerUser = (data) => api.post('/auth/register', data);
export const getProfile = () => api.get('/auth/me');
export const fetchProducts = () => api.get('/user/products');
export const fetchRestaurants = () => api.get('/user/restaurants');
export const fetchUserOrders = () => api.get('/user/orders');
export const createProduct = (data) => api.post('/restaurant/products', data);
export const createPaymentIntent = (data) => api.post('/orders/payment-intent', data);
export const createOrder = (data) => api.post('/orders', data);
export const fetchAdminRestaurants = () => api.get('/admin/restaurants');
export const updateRestaurantStatus = (id, action) => api.patch(`/admin/restaurants/${id}`, { action });
export const fetchRestaurantProducts = () => api.get('/restaurant/products');
export const fetchRestaurantOrders = () => api.get('/restaurant/orders');

export default api;
