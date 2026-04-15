import api from './api';
import { 
  AuthResponse, 
  LoginRequest, 
  RegisterRequest,
  User 
} from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const authService = {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', credentials);
    return response.data;
  },

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', data);
    return response.data;
  },

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } finally {
      await AsyncStorage.removeItem('auth_token');
      await AsyncStorage.removeItem('user_data');
    }
  },

  async getCurrentUser(): Promise<User | null> {
    const userData = await AsyncStorage.getItem('user_data');
    return userData ? JSON.parse(userData) : null;
  },

  async saveAuthData(authResponse: AuthResponse): Promise<void> {
    await AsyncStorage.setItem('auth_token', authResponse.data.token);
    await AsyncStorage.setItem('user_data', JSON.stringify(authResponse.data.user));
  },

  async getToken(): Promise<string | null> {
    return await AsyncStorage.getItem('auth_token');
  },

  async hasValidToken(): Promise<boolean> {
    const token = await this.getToken();
    return token !== null;
  },
};

export default authService;