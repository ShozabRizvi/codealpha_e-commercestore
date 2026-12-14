import axios from 'axios';

export const isShowcaseMode = import.meta.env.VITE_SHOWCASE_MODE === 'true';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  try {
    const storedUser = localStorage.getItem('userInfo');
    if (storedUser) {
      const user = JSON.parse(storedUser) as { token?: string };
      if (user.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    }
  } catch {
    // Ignore invalid stored session data; the request can return 401 if auth is required.
  }
  return config;
});

export default api;
