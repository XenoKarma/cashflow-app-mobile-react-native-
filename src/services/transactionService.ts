import api from './api';
import { 
  Transaction, 
  TransactionRequest, 
  TransactionResponse,
  TransactionsResponse 
} from '../types';

export const transactionService = {
  async getAll(): Promise<TransactionsResponse> {
    const response = await api.get<TransactionsResponse>('/transactions');
    return response.data;
  },

  async getById(id: number): Promise<TransactionResponse> {
    const response = await api.get<TransactionResponse>(`/transactions/${id}`);
    return response.data;
  },

  async create(data: TransactionRequest): Promise<TransactionResponse> {
    const response = await api.post<TransactionResponse>('/transactions', data);
    return response.data;
  },

  async update(id: number, data: TransactionRequest): Promise<TransactionResponse> {
    const response = await api.put<TransactionResponse>(`/transactions/${id}`, data);
    return response.data;
  },

  async delete(id: number): Promise<TransactionResponse> {
    const response = await api.delete<TransactionResponse>(`/transactions/${id}`);
    return response.data;
  },

  async getRecent(limit: number = 10): Promise<TransactionsResponse> {
    const response = await api.get<TransactionsResponse>('/transactions', {
      params: { limit },
    });
    return response.data;
  },
};

export default transactionService;