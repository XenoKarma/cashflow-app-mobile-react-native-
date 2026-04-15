import api from './api';
import { 
  Account, 
  AccountResponse,
  AccountsResponse,
  Summary,
  SummaryResponse 
} from '../types';

export const accountService = {
  async getAll(): Promise<AccountsResponse> {
    const response = await api.get<AccountsResponse>('/accounts');
    return response.data;
  },

  async getById(id: number): Promise<AccountResponse> {
    const response = await api.get<AccountResponse>(`/accounts/${id}`);
    return response.data;
  },

  async create(data: { name: string; balance?: number }): Promise<AccountResponse> {
    const response = await api.post<AccountResponse>('/accounts', data);
    return response.data;
  },

  async update(id: number, data: { name?: string; balance?: number }): Promise<AccountResponse> {
    const response = await api.put<AccountResponse>(`/accounts/${id}`, data);
    return response.data;
  },

  async delete(id: number): Promise<AccountResponse> {
    const response = await api.delete<AccountResponse>(`/accounts/${id}`);
    return response.data;
  },

  async getSummary(): Promise<SummaryResponse> {
    const response = await api.get<SummaryResponse>('/summary');
    return response.data;
  },
};

export default accountService;