// User and Auth
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
}

// Expenses
export interface Expense {
  id: string
  userId: string
  amount: number
  category: string
  description: string
  date: Date
  receipt?: string
}

// Budget
export interface Budget {
  id: string
  userId: string
  category: string
  limit: number
  spent: number
  month: string
}

// AI Insight
export interface AIInsight {
  id: string
  userId: string
  title: string
  description: string
  recommendation: string
  impact: 'positive' | 'negative' | 'neutral'
  createdAt: Date
}

// Dashboard Stats
export interface DashboardStats {
  totalSpent: number
  monthlyAverage: number
  largestExpense: Expense | null
  topCategory: string
  budgetHealth: 'good' | 'warning' | 'critical'
}

// Category
export type ExpenseCategory =
  | 'Food & Canteen'
  | 'Travel & Commute'
  | 'Recharge & Bills'
  | 'Entertainment'
  | 'Shopping'
  | 'Healthcare'
  | 'Education'
  | 'Other'

  export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
    'Food & Canteen',
    'Travel & Commute',
    'Recharge & Bills',
    'Entertainment',
    'Shopping',
    'Healthcare',
    'Education',
    'Other',
  ]

  export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
    'Food & Canteen': 'bg-orange-500',
    'Travel & Commute': 'bg-blue-500',
    'Recharge & Bills': 'bg-yellow-500',
    Entertainment: 'bg-pink-500',
    Shopping: 'bg-purple-500',
    Healthcare: 'bg-red-500',
    Education: 'bg-cyan-500',
    Other: 'bg-gray-500',
  }
