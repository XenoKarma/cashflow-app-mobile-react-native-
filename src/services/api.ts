import axios, { AxiosInstance, AxiosError } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Ganti dengan IP address laptop Anda atau gunakan ngrok untuk produksi
const BASE_URL = 'http://192.168.1.2:8000/api';

const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Interceptor untuk menambahkan token ke setiap request
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor untuk menangani response error
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired atau invalid - hapus token dan redirect ke login
      AsyncStorage.removeItem('auth_token');
      AsyncStorage.removeItem('user_data');
    }
    return Promise.reject(error);
  }
);

export default api;
export { BASE_URL };