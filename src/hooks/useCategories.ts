import { useState, useEffect, useCallback } from 'react';
import { categoryService } from '../services';
import { Category } from '../types';

interface UseCategoriesReturn {
  categories: Category[];
  incomeCategories: Category[];
  expenseCategories: Category[];
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  createCategory: (data: { name: string; type: 'income' | 'expense' }) => Promise<void>;
  deleteCategory: (id: number) => Promise<void>;
}

export const useCategories = (): UseCategoriesReturn => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await categoryService.getAll();
      setCategories(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch categories');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const createCategory = async (data: { name: string; type: 'income' | 'expense' }) => {
    try {
      setIsLoading(true);
      await categoryService.create(data);
      await fetchCategories();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create category');
      throw err;
    }
  };

  const deleteCategory = async (id: number) => {
    try {
      setIsLoading(true);
      await categoryService.delete(id);
      await fetchCategories();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete category');
      throw err;
    }
  };

  const incomeCategories = categories.filter(c => c.type === 'income');
  const expenseCategories = categories.filter(c => c.type === 'expense');

  return {
    categories,
    incomeCategories,
    expenseCategories,
    isLoading,
    error,
    refresh: fetchCategories,
    createCategory,
    deleteCategory,
  };
};

export default useCategories;