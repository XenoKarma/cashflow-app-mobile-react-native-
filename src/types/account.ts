export interface Account {
  id: number;
  name: string;
  balance: number;
  created_at?: string;
  updated_at?: string;
}

export interface Summary {
  total_balance: number;
  total_income: number;
  total_expense: number;
}

export interface AccountResponse {
  success: boolean;
  message: string;
  data: Account;
}

export interface AccountsResponse {
  success: boolean;
  message: string;
  data: Account[];
}

export interface SummaryResponse {
  success: boolean;
  message: string;
  data: Summary;
}