import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
});

// Add a request interceptor to attach JWT token
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const login = (formData) => API.post('/auth/login', formData);
export const register = (formData) => API.post('/auth/register', formData);
export const getMe = () => API.get('/auth/me');

export const fetchProducts = () => API.get('/products');
export const fetchMyOrders = () => API.get('/orders/myorders');
export const createOrder = (orderData) => API.post('/orders', orderData);
export const createRazorpayOrder = (amount) => API.post('/orders/razorpay', { amount });

export const getAdminAnalytics = () => API.get('/admin/analytics');

export default API;
