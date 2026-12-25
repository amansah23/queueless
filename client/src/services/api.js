
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Automatically attach login token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Auth APIs
export const registerUser = (data) =>
  api.post('/auth/register', data);

export const loginUser = (data) =>
  api.post('/auth/login', data);

export const getMe = () =>
  api.get('/auth/me');

// Shopkeeper queue APIs
export const getCustomers = () =>
  api.get('/queue');

export const addCustomer = (data) =>
  api.post('/queue', data);

export const updateStatus = (id, status) =>
  api.patch(`/queue/${id}/status`, { status });

export const deleteCustomer = (id) =>
  api.delete(`/queue/${id}`);

// Public customer APIs
// Public customer APIs
export const getPublicShop = (slug) =>
  api.get(`/queue/public/${slug}`);

export const joinPublicQueue = (slug, data) =>
  api.post(`/queue/public/${slug}/join`, data);

export const trackCustomer = (slug, token) =>
  api.get(`/queue/public/${slug}/${token}`);

export default api;
