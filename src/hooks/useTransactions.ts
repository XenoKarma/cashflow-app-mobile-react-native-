import { useState, useEffect, useCallback } from 'react';
import { transactionService } from '../services';
import { Transaction, TransactionRequest } from '../types';

interface UseTransactionsReturn {
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  createTransaction: (data: TransactionRequest) => Promise<void>;
  deleteTransaction: (id: number) => Promise<void>;
}

export const useTransactions = (): UseTransactionsReturn => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await transactionService.getAll();
      setTransactions(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch transactions');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const createTransaction = async (data: TransactionRequest) => {
    try {
      setIsLoading(true);
      await transactionService.create(data);
      await fetchTransactions();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create transaction');
      throw err;
    }
  };

  const deleteTransaction = async (id: number) => {
    try {
      setIsLoading(true);
      await transactionService.delete(id);
      await fetchTransactions();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete transaction');
      throw err;
    }
  };

  return {
    transactions,
    isLoading,
    error,
    refresh: fetchTransactions,
    createTransaction,
    deleteTransaction,
  };
};

export default useTransactions;