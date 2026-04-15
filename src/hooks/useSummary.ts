import { useState, useEffect, useCallback } from 'react';
import { accountService } from '../services';
import { Summary, Transaction } from '../types';

interface UseSummaryReturn {
  summary: Summary | null;
  recentTransactions: Transaction[];
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export const useSummary = (): UseSummaryReturn => {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSummary = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const summaryResponse = await accountService.getSummary();
      setSummary(summaryResponse.data);

      // Fetch recent transactions
      const transactionsResponse = await accountService.getSummary();
      // Note: You might need to add a separate endpoint for recent transactions
      // For now, we'll check if there's a recent transactions endpoint
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch summary');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  return {
    summary,
    recentTransactions,
    isLoading,
    error,
    refresh: fetchSummary,
  };
};

export default useSummary;