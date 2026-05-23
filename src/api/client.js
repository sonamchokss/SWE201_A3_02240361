import axios from 'axios';
import { API_BASE_URL, REQUEST_TIMEOUT } from '../config';

/**
 * Centralised Axios instance.
 * All API calls go through this so headers / error handling are consistent.
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT,
  headers: { 'Content-Type': 'application/json' },
});

// ── Response interceptor: normalise errors ──────────────────────────────────
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      return Promise.reject(new Error('Request timed out. Please try again.'));
    }
    if (!error.response) {
      return Promise.reject(
        new Error('Network error. Please check your connection.')
      );
    }
    const { status } = error.response;
    if (status === 404) return Promise.reject(new Error('Resource not found.'));
    if (status >= 500)
      return Promise.reject(new Error('Server error. Please try again later.'));
    return Promise.reject(error);
  }
);

export default apiClient;
