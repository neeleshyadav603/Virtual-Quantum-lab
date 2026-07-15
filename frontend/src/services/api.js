import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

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
    const response = await api.delete(`/experiments/${experimentId}`);
    return response.data;
  } catch (error) {
    console.error('Delete experiment error:', error);
    throw error;
  }
};

export const exportCode = async (circuitData, format = 'qiskit') => {
  try {
    const response = await api.post('/export-code', { circuit: circuitData, format });
    return response.data;
  } catch (error) {
    console.error('Export code error:', error);
    throw error;
  }
};

export default api;
