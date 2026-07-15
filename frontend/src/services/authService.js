import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Authentication
export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const register = async (email, username, password, fullName) => {
  const response = await api.post('/auth/register', {
    email,
    username,
    password,
    full_name: fullName,
  });
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

export const logout = async () => {
  await api.post('/auth/logout');
};

export const refreshToken = async (refreshToken) => {
  const response = await api.post('/auth/refresh', {}, {
    headers: { Authorization: `Bearer ${refreshToken}` }
  });
  return response.data;
};

// Experiments
export const listExperiments = async () => {
  const response = await api.get('/api/experiments');
  return response.data;
};

export const getExperiment = async (experimentId) => {
  const response = await api.get(`/api/experiments/${experimentId}`);
  return response.data;
};

export const createExperiment = async (experiment) => {
  const response = await api.post('/api/experiments', experiment);
  return response.data;
};

export const updateExperiment = async (experimentId, experiment) => {
  const response = await api.put(`/api/experiments/${experimentId}`, experiment);
  return response.data;
};

export const deleteExperiment = async (experimentId) => {
  await api.delete(`/api/experiments/${experimentId}`);
};

export const duplicateExperiment = async (experimentId) => {
  const response = await api.post(`/api/experiments/${experimentId}/duplicate`);
  return response.data;
};

export const shareExperiment = async (experimentId, isShared) => {
  const response = await api.post(`/api/experiments/${experimentId}/share`, { is_shared: isShared });
  return response.data;
};

// Simulation
export const simulateCircuit = async (circuitData) => {
  const response = await api.post('/api/simulate', circuitData);
  return response.data;
};
