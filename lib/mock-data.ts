// Mock data for demo purposes
import { Expense, Budget, AIInsight, DashboardStats } from './types'

export const mockExpenses: Expense[] = [
  {
    id: '1',
    userId: 'user1',
    description: 'Swiggy Order',
    category: 'Food & Dining',
    amount: 249,
    date: new Date(2026, 5, 1),
  },
  {
    id: '2',
    userId: 'user1',
    description: 'Rapido Ride',
    category: 'Transportation',
    amount: 85,
    date: new Date(2026, 5, 2),
  },
  {
    id: '3',
    userId: 'user1',
    description: 'College Canteen',
    category: 'Food & Dining',
    amount: 120,
    date: new Date(2026, 5, 3),
  },
  {
    id: '4',
    userId: 'user1',
    description: 'Jio Recharge',
    category: 'Utilities',
    amount: 299,
    date: new Date(2026, 5, 4),
  },
  {
    id: '5',
    userId: 'user1',
    description: 'Metro Smart Card Recharge',
    category: 'Transportation',
    amount: 500,
    date: new Date(2026, 5, 5),
  },
  {
    id: '6',
    userId: 'user1',
    description: 'PhonePe Transfer',
    category: 'Other',
    amount: 150,
    date: new Date(2026, 5, 6),
  },
]

export const mockBudgets: Budget[] = [
  {
    id: '1',
    userId: 'user1',
    category: 'Food & Dining',
    limit: 5000,
    spent: 3200,
    month: '2026-06',
  },
  {
    id: '2',
    userId: 'user1',
    category: 'Transportation',
    limit: 3000,
    spent: 1800,
    month: '2026-06',
  },
  {
    id: '3',
    userId: 'user1',
    category: 'Entertainment',
    limit: 2000,
    spent: 950,
    month: '2026-06',
  },
  {
    id: '4',
    userId: 'user1',
    category: 'Education',
    limit: 2500,
    spent: 1100,
    month: '2026-06',
  },
]

export const mockInsights: AIInsight[] = [
  {
    id: '1',
    userId: 'user1',
    title: 'High Swiggy Spending',
    description:
      'Your food delivery spending is 25% higher than last month.',
    recommendation:
      'Reducing food delivery orders by two per week could save around ₹800 every month.',
    impact: 'negative',
    createdAt: new Date(2026, 5, 5),
  },
  {
    id: '2',
    userId: 'user1',
    title: 'Travel Budget Under Control',
    description:
      'Your transportation expenses are within the planned monthly budget.',
    recommendation:
      'Continue using metro and public transport to keep travel costs low.',
    impact: 'positive',
    createdAt: new Date(2026, 5, 4),
  },
  {
    id: '3',
    userId: 'user1',
    title: 'Savings Opportunity',
    description:
      'Small daily purchases are adding up over time.',
    recommendation:
      'Setting a daily spending limit can help increase monthly savings.',
    impact: 'neutral',
    createdAt: new Date(2026, 5, 3),
  },
]

export const mockDashboardStats: DashboardStats = {
  totalSpent: 5203,
  monthlyAverage: 2601,
  largestExpense: mockExpenses[4],
  topCategory: 'Food & Dining',
  budgetHealth: 'good',
}