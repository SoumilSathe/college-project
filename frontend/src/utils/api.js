import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

API.interceptors.request.use((config) => {
  const stored = localStorage.getItem('cloudcare_user');
  if (stored) {
    config.headers.Authorization = `Bearer ${JSON.parse(stored).token}`;
  }
  return config;
});

export default API;
