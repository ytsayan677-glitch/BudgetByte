'use client'

import { motion } from 'framer-motion'
import { AppLayout } from '@/components/app-layout'
import { Navbar } from '@/components/navbar'
import { SpendingCard } from '@/components/spending-card'
import { SpendingCharts } from '@/components/spending-charts'
import { RecentTransactions } from '@/components/recent-transactions'
import { Button } from '@/components/ui/button'
import { useState, useEffect } from 'react'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { auth, db } from '@/lib/firebase'
import { Wallet, TrendingUp, Calendar, PlusCircle } from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
 const [expenses, setExpenses] = useState<any[]>([])
const [stats, setStats] = useState({
  totalSpent: 0,
  monthlyAverage: 0,
  largestExpense: null as any,
})
const fetchDashboardData = async () => {
  const user = auth.currentUser

  if (!user) return

  const q = query(
    collection(db, 'expenses'),
    where('userId', '==', user.uid)
  )

  const snapshot = await getDocs(q)

  const expenseData = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }))

  setExpenses(expenseData)

  const totalSpent = expenseData.reduce(
    (sum: number, expense: any) => sum + expense.amount,
    0
  )

  const largestExpense =
    expenseData.length > 0
      ? expenseData.reduce((max: any, current: any) =>
          current.amount > max.amount ? current : max
        )
      : null

  setStats({
    totalSpent,
    monthlyAverage: totalSpent,
    largestExpense,
  })
}
useEffect(() => {
  const unsubscribe = auth.onAuthStateChanged((user) => {
    if (user) {
      fetchDashboardData()
    }
  })

  return () => unsubscribe()
}, [])
  return (
    <AppLayout>
      <Navbar />
      <main className="flex-1 p-6 md:p-8">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
          <h1 className="text-4xl font-bold mb-2">Financial Dashboard</h1>
            <p className="text-muted-foreground">
  Track your monthly expenses, savings, and spending habits with AI-powered insights.
</p>
          </div>
          <Link href="/expenses">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="gap-2 w-full md:w-auto bg-gradient-to-r from-primary to-accent">
                <PlusCircle size={18} />
                Add Expense
              </Button>
            </motion.div>
          </Link>
        </motion.div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <SpendingCard
            label="This Month's Spending"
            amount={stats.totalSpent}
            change={12}
            icon={<Wallet size={24} />}
            highlight
            delay={0}
          />
          <SpendingCard
            label="Average Monthly Expense"
            amount={stats.monthlyAverage}
            change={-5}
            icon={<Calendar size={24} />}
            delay={0.1}
          />
          <SpendingCard
            label="Highest Transaction"
            amount={stats.largestExpense?.amount || 0}
            change={8}
            icon={<TrendingUp size={24} />}
            delay={0.2}
          />
          <SpendingCard
            label="Top Spending Category"
            amount={stats.totalSpent * 0.62}
            change={8}
            icon={<Wallet size={24} />}
            delay={0.3}
          />
        </div>

        {/* Charts */}
        <div className="mb-8">
          <SpendingCharts />
        </div>

        {/* Recent Transactions */}
        <div className="mb-8">
          <RecentTransactions transactions={expenses} />
        </div>

        {/* Budget Overview */}
        <motion.div
          className="bg-card border border-border rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Monthly Budget Overview</h3>
            <Link href="/budgets">
              <Button variant="outline" size="sm" className="hover:bg-primary/10">
              Manage Budget
              </Button>
            </Link>
          </div>
          <div className="space-y-4">
            {[
                { category: 'Food (Canteen, Swiggy, Zomato)', spent: 3200, limit: 5000 },
                { category: 'Travel (Metro, Bus, Rapido)', spent: 1800, limit: 3000 },
                { category: 'Recharge & Entertainment', spent: 950, limit: 2000 },
            ].map((budget, idx) => {
              const percentage = (budget.spent / budget.limit) * 100
              return (
                <motion.div
                  key={budget.category}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + idx * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{budget.category}</span>
                    <span className="text-sm text-muted-foreground">
                    ₹{budget.spent.toLocaleString()} / ₹{budget.limit.toLocaleString()}
                    </span>
                  </div>
                  <motion.div
                    className="w-full bg-muted rounded-full h-2 overflow-hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.5 + idx * 0.1 }}
                  >
                    <motion.div
                      className={`h-full transition-all ${
                        percentage > 90
                          ? 'bg-destructive'
                          : percentage > 75
                            ? 'bg-accent'
                            : 'bg-primary'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(percentage, 100)}%` }}
                      transition={{ duration: 0.8, delay: 0.6 + idx * 0.1 }}
                    />
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </main>
    </AppLayout>
  )
}
