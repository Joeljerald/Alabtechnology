import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 45000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Tasks
export const createTask = (form) => api.post('/tasks', form);

export const getTasks = (params, signal) => api.get('/tasks', { params, signal });

export const updateTask = (id, form) => api.patch(`/tasks/${id}`, form);

export const deleteTask = (id) => api.delete(`/tasks/${id}`);

export const getTaskSummary = (signal) => api.get('/tasks/summary', { signal });

// Account
export const registerUser = (form) => api.post('/auth/register', form);
export const loginUser = (form) => api.post('/auth/login', form);
export const logoutUser = () => api.post('/auth/logout');
export const getCurrentUser = () => api.get('/auth/me');

// Handle expired sessions in one place.
let onUnauthorizedCallback = null;

export const registerUnauthorizedHandler = (handler) => {
  onUnauthorizedCallback = handler;
};

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || '';
    const isAuthEndpoint =
      requestUrl.includes('/auth/login') ||
      requestUrl.includes('/auth/register') ||
      requestUrl.includes('/auth/me');

    if (status === 401 && !isAuthEndpoint && onUnauthorizedCallback) {
      onUnauthorizedCallback();
    }

    return Promise.reject(error);
  }
);

export const getApiErrorMessage = (error, fallback = 'Something went wrong. Please try again.') => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.code === 'ECONNABORTED') {
    return 'The server is still waking up and took too long to respond. Please try again.';
  }
  if (error.code === 'ERR_NETWORK' || !error.response) {
    return 'Unable to reach the server. Please check your connection or retry in a moment.';
  }
  return fallback;
};
