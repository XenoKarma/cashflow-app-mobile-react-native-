import api from './api';
import { 
  Category, 
  CategoryResponse,
  CategoriesResponse 
} from '../types';

export const categoryService = {
  async getAll(): Promise<CategoriesResponse> {
    const response = await api.get<CategoriesResponse>('/categories');
    return response.data;
  },

  async getById(id: number): Promise<CategoryResponse> {
    const response = await api.get<CategoryResponse>(`/categories/${id}`);
    return response.data;
  },

  async getByType(type: 'income' | 'expense'): Promise<CategoriesResponse> {
    const response = await api.get<CategoriesResponse>('/categories', {
      params: { type },
    });
    return response.data;
  },

  async create(data: { name: string; type: 'income' | 'expense'; icon?: string; color?: string }): Promise<CategoryResponse> {
    const response = await api.post<CategoryResponse>('/categories', data);
    return response.data;
  },

  async update(id: number, data: { name?: string; type?: 'income' | 'expense'; icon?: string; color?: string }): Promise<CategoryResponse> {
    const response = await api.put<CategoryResponse>(`/categories/${id}`, data);
    return response.data;
  },

  async delete(id: number): Promise<CategoryResponse> {
    const response = await api.delete<CategoryResponse>(`/categories/${id}`);
    return response.data;
  },
};

export default categoryService;