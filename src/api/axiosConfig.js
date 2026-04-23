import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

// Interceptor: agrega JWT y dispara loading global
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('siani_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  if (config.skipLoading !== true) {
    window.dispatchEvent(new CustomEvent('loading-start', { detail: config.loadingMessage }));
  }
  return config;
});

// Interceptor: manejo global de errores + ocultar loading
api.interceptors.response.use(
  (response) => {
    if (response.config.skipLoading !== true) {
      window.dispatchEvent(new Event('loading-end'));
    }
    return response;
  },
  (error) => {
    if (error.config?.skipLoading !== true) {
      window.dispatchEvent(new Event('loading-end'));
    }
    if (error.response?.status === 401) {
      localStorage.removeItem('siani_token');
      window.location.href = '/login';
    } else {
      // Emitir evento global para mostrar error en Snackbar
      const errorMessage = error.response?.data?.message 
        || error.message 
        || 'Error de conexión con el servidor';
      window.dispatchEvent(new CustomEvent('api-error', { detail: errorMessage }));
    }
    return Promise.reject(error);
  }
);

export default api;
