import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Users API
export const usersAPI = {
  getAll: () => api.get('/users'),
  create: (userData) => api.post('/users', userData),
  update: (id, userData) => api.put(`/users/${id}`, userData),
  delete: (id) => api.delete(`/users/${id}`),
  linkFriend: (id, friendId) => api.post(`/users/${id}/link`, { friendId }),
  unlinkFriend: (id, friendId) => api.delete(`/users/${id}/unlink`, { data: { friendId } }),
};

// Graph API
export const graphAPI = {
  getGraph: () => api.get('/graph'),
};

export default api;

