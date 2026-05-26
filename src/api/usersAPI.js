import axios from 'axios';

const API_BASE_URL = 'http://35.178.111.40:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

const extractMessage = (data) => {
  if (!data) return 'An error occurred';
  if (Array.isArray(data.detail)) {
    return data.detail
      .map((item) => item?.msg || item?.message)
      .filter(Boolean)
      .join(', ') || 'Validation failed';
  }
  return data.message || data.detail || data.error || 'An error occurred';
};

const handleAPIError = (error) => {
  if (error.response) {
    const status = error.response.status;
    const data = error.response.data;
    const message = extractMessage(data);
    return {
      status,
      message,
      data,
    };
  }
  if (error.request) {
    return {
      status: 0,
      message: 'No response from server. Please check your connection.',
      data: null,
    };
  }
  return {
    status: 0,
    message: error.message || 'An error occurred',
    data: null,
  };
};

export const usersAPI = {
  getAllUsers: async (params) => {
    try {
      const response = await apiClient.get('/users', { params });
      return response.data;
    } catch (error) {
      throw handleAPIError(error);
    }
  },

  getUserById: async (id) => {
    try {
      const response = await apiClient.get(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw handleAPIError(error);
    }
  },

  createUser: async (userData) => {
    try {
      const response = await apiClient.post('/users', userData);
      return response.data;
    } catch (error) {
      throw handleAPIError(error);
    }
  },

  updateUser: async (id, userData) => {
    try {
      const response = await apiClient.patch(`/users/${id}`, userData);
      return response.data;
    } catch (error) {
      throw handleAPIError(error);
    }
  },

  deleteUser: async (id) => {
    try {
      const response = await apiClient.delete(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw handleAPIError(error);
    }
  },
};

export default apiClient;
