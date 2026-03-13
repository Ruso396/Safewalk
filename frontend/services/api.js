import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../config/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000
});

// Attach JWT token automatically
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      // ignore token read errors
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Basic global error handling hook
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.log('API error:', error.response.status, error.response.data);
    } else {
      console.log('API error:', error.message);
    }
    return Promise.reject(error);
  }
);

export default api;

