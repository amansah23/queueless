import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getCustomers = () =>
  api.get('/queue');

export const addCustomer = (data) =>
  api.post('/queue', data);

export const trackCustomer = (token) =>
  api.get(`/queue/${token}`);

export const updateStatus = (id, status) =>
  api.patch(`/queue/${id}/status`, { status });

export const deleteCustomer = (id) =>
  api.delete(`/queue/${id}`);

export default api;