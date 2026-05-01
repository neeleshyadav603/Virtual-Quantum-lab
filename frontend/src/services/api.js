import axios from 'axios';
import { clearAuthSession, getAccessToken, getRefreshToken, storeAuthSession } from './session';

function resolveApiBaseUrl() {
  const configuredBaseUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/$/, '');
  return configuredBaseUrl.endsWith('/api') ? configuredBaseUrl.slice(0, -4) : configuredBaseUrl;
}

const API_BASE_URL = resolveApiBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
  },
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshPromise = null;

const isRefreshableRequest = (url = '') => {
  return !url.includes('/auth/login') && !url.includes('/auth/register') && !url.includes('/auth/refresh');
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config || {};
    const refreshTokenValue = getRefreshToken();

    if (
      error.response?.status === 401 &&
      refreshTokenValue &&
      !originalRequest._retry &&
      isRefreshableRequest(originalRequest.url)
    ) {
      try {
        originalRequest._retry = true;

        if (!refreshPromise) {
          refreshPromise = axios
            .post(
              `${API_BASE_URL}/auth/refresh`,
              {},
              {
                headers: { Authorization: `Bearer ${refreshTokenValue}` },
              }
            )
            .then((response) => {
              storeAuthSession(response.data);
              return response.data.access_token;
            })
            .finally(() => {
              refreshPromise = null;
            });
        }

        const accessToken = await refreshPromise;
        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        clearAuthSession();
        return Promise.reject(refreshError);
      }
    }

    if (error.response?.status === 401) {
      clearAuthSession();
    }
    return Promise.reject(error);
  }
);

export const login = async (email, password) => {
  const response = await api.post('/auth/login', {
    email: email.trim(),
    password,
  });
  return response.data;
};

export const register = async (email, username, password, fullName) => {
  const payload = {
    email: email.trim(),
    username: username.trim(),
    password,
  };
  const normalizedFullName = fullName?.trim();

  if (normalizedFullName) {
    payload.full_name = normalizedFullName;
  }

  const response = await api.post('/auth/register', payload);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

export const simulateCircuit = async (circuitData) => {
  try {
    const response = await api.post('/api/simulate', circuitData);
    return response.data;
  } catch (error) {
    console.error('Simulation error:', error);
    throw error;
  }
};

export const saveExperiment = async (experiment) => {
  try {
    const response = await api.post('/api/experiments', experiment);
    return response.data;
  } catch (error) {
    console.error('Save experiment error:', error);
    throw error;
  }
};

export const loadExperiment = async (experimentId) => {
  try {
    const response = await api.get(`/api/experiments/${experimentId}`);
    return response.data;
  } catch (error) {
    console.error('Load experiment error:', error);
    throw error;
  }
};

export const listExperiments = async () => {
  try {
    const response = await api.get('/api/experiments');
    return response.data;
  } catch (error) {
    console.error('List experiments error:', error);
    throw error;
  }
};

export const deleteExperiment = async (experimentId) => {
  try {
    const response = await api.delete(`/api/experiments/${experimentId}`);
    return response.data;
  } catch (error) {
    console.error('Delete experiment error:', error);
    throw error;
  }
};

export const updateExperiment = async (experimentId, experiment) => {
  const response = await api.put(`/api/experiments/${experimentId}`, experiment);
  return response.data;
};

export const duplicateExperiment = async (experimentId) => {
  const response = await api.post(`/api/experiments/${experimentId}/duplicate`);
  return response.data;
};

export const shareExperiment = async (experimentId, isShared = true) => {
  const response = await api.post(`/api/experiments/${experimentId}/share`, { is_shared: isShared });
  return response.data;
};

export const getSharedExperiment = async (experimentId) => {
  const response = await api.get(`/api/shared/${experimentId}`);
  return response.data;
};

export const getSimulationHistory = async () => {
  const response = await api.get('/api/simulation-history');
  return response.data;
};

export default api;
