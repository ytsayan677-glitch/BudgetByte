'use client'

import { formatDate } from '@/lib/utils'
import {
  Receipt,
  Utensils,
  Bus,
  Smartphone,
  BookOpen,
  Wallet,
} from 'lucide-react'
import { Expense } from '@/lib/types'

interface RecentTransactionsProps {
  transactions?: Expense[]
}
const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Food & Dining':
      return <Utensils size={24} className="text-orange-500" />

    case 'Transportation':
      return <Bus size={24} className="text-blue-500" />

    case 'Utilities':
      return <Smartphone size={24} className="text-green-500" />

    case 'Education':
      return <BookOpen size={24} className="text-purple-500" />

    default:
      return <Wallet size={24} className="text-primary" />
  }
}
export function RecentTransactions({ 
  transactions = [] 
}: RecentTransactionsProps) {
  if (transactions.length === 0) {
    return (
      <div className="bg-card border border-border rounded-xl p-6 text-center">
        <Receipt size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
        <h3 className="text-lg font-semibold mb-2">
  No expenses recorded yet
</h3>
<p className="text-muted-foreground">
  Add your first expense to start tracking your spending.
</p>
      </div>
    )
  }

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="p-6 border-b border-border">
      <h3 className="text-lg font-semibold">
  Recent Expenses
</h3>
      </div>
      <div className="divide-y divide-border">
        {transactions.slice(0, 5).map((transaction) => (
          <div key={transaction.id} className="p-6 flex items-center justify-between hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              {getCategoryIcon(transaction.category)}
              </div>
              <div>
                <p className="font-medium">{transaction.description}</p>
                <p className="text-sm text-muted-foreground">{transaction.category}</p>
              </div>
            </div>
            <div className="text-right">
            <p className="font-semibold text-destructive">
  -₹{transaction.amount.toLocaleString('en-IN')}
</p>
              <p className="text-xs text-muted-foreground">{formatDate(new Date(transaction.date))}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
