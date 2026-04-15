export interface Category {
  id: number;
  name: string;
  type: 'income' | 'expense';
  icon?: string;
  color?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Transaction {
  id: number;
  amount: number;
  description: string;
  type: 'income' | 'expense';
  category_id: number;
  category?: Category;
  date: string;
  created_at?: string;
  updated_at?: string;
}

export interface TransactionRequest {
  amount: number;
  description: string;
  type: 'income' | 'expense';
  category_id: number;
  date: string;
}

export interface TransactionResponse {
  success: boolean;
  message: string;
  data: Transaction;
}

export interface TransactionsResponse {
  success: boolean;
  message: string;
  data: Transaction[];
}

export interface CategoryResponse {
  success: boolean;
  message: string;
  data: Category;
}

export interface CategoriesResponse {
  success: boolean;
  message: string;
  data: Category[];
}