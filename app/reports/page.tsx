'use client'

import { AppLayout } from '@/components/app-layout'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { BarChart3, Download, Calendar, FileText } from 'lucide-react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { useEffect, useState } from 'react'
import {
  collection,
  getDocs,
  query,
  where
} from 'firebase/firestore'
import jsPDF from "jspdf"

import { auth, db } from '@/lib/firebase'

export default function ReportsPage() {
  const exportPDF = () => {
  const doc = new jsPDF()

  const totalSpent = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  )

  doc.setFontSize(20)
  doc.text("BudgetByte Expense Report", 20, 20)

  doc.setFontSize(12)
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 35)
  doc.text(`Total Expenses: ${expenses.length}`, 20, 45)
  doc.text(`Total Spent: Rs. ${totalSpent}`, 20, 55)

  let y = 75

  expenses.forEach((expense, index) => {
    doc.text(`${index + 1}. ${expense.description}`, 20, y)
    doc.text(`${expense.category}`, 90, y)
    doc.text(`Rs. ${expense.amount}`, 150, y)

    y += 10
  })

  doc.save("BudgetByte-Report.pdf")
}

  
  const [expenses, setExpenses] = useState<any[]>([])
const [loading, setLoading] = useState(true)
console.log(expenses)

useEffect(() => {
  const unsubscribe = auth.onAuthStateChanged((user) => {
    if (user) {
      fetchExpenses()
    }
  })

  return () => unsubscribe()
}, [])

const fetchExpenses = async () => {
  try {
    const user = auth.currentUser

    if (!user) return

    const q = query(
      collection(db, 'expenses'),
      where('userId', '==', user.uid)
    )

    const snapshot = await getDocs(q)

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))

    setExpenses(data as any)
  } catch (error) {
    console.error(error)
  } finally {
    setLoading(false)
  }
}
  const monthlyData = expenses.map((expense) => ({
  month: new Date(expense.date).toLocaleDateString(
    'en-US',
    { month: 'short' }
  ),
  amount: Number(expense.amount),
}))

  const categoryMap: Record<string, number> = {}

expenses.forEach((expense) => {
  const category = expense.category || 'Other'

  categoryMap[category] =
    (categoryMap[category] || 0) +
    Number(expense.amount)
})

const categoryData = Object.entries(categoryMap).map(
  ([category, amount]) => ({
    category,
    amount,
  })
)

  return (
    <AppLayout>
      <Navbar />
      <main className="flex-1 p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
          <h1 className="text-4xl font-bold mb-2">Expense Reports</h1>
          <p className="text-muted-foreground">
  Analyze your spending patterns and track monthly expenses.
</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" className="gap-2">
              <Calendar size={18} />
              This Month
            </Button>
            <Button className="gap-2" onClick={exportPDF}>
  <Download size={18} />
  Export Report
</Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-sm text-muted-foreground mb-2">Total Spent</p>
           <p className="text-3xl font-bold">
  ₹{expenses
    .reduce((sum, e) => sum + Number(e.amount), 0)
    .toLocaleString('en-IN')}
</p>
            <p className="text-xs text-muted-foreground mt-2">+12% from last month</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-sm text-muted-foreground mb-2">Average Daily</p>
            <p className="text-3xl font-bold">
  ₹{Math.round(
    expenses.reduce(
      (sum, e) => sum + Number(e.amount),
      0
    ) / 30
  )}
</p>
            <p className="text-xs text-muted-foreground mt-2">Over 30 days</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-sm text-muted-foreground mb-2">Largest Expense</p>
            <p className="text-3xl font-bold">
  ₹{Math.max(
    ...expenses.map((e) => Number(e.amount)),
    0
  ).toLocaleString('en-IN')}
</p>
            <p className="text-xs text-muted-foreground mt-2">Food & Dining</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-sm text-muted-foreground mb-2">Budget Status</p>
            <p className="text-3xl font-bold">85%</p>
            <p className="text-xs text-muted-foreground mt-2">Of monthly limit</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Monthly Trend */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-6">Monthly Spending Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-foreground)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="var(--color-primary)"
                  fillOpacity={1}
                  fill="url(#colorAmount)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Category Breakdown */}
          <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-6">
  Category-wise Spending
</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-foreground)',
                  }}
                />
                <Legend />
                <Bar
                  dataKey="amount"
                  fill="var(--color-primary)"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Report Generator */}
        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-xl p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Generate Custom Reports</h3>
              <p className="text-muted-foreground mb-6">
                Create detailed reports for specific time periods or categories.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold text-primary">
                    1
                  </div>
                  <span className="text-sm">Select date range and categories</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold text-primary">
                    2
                  </div>
                  <span className="text-sm">Customize visualization and metrics</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold text-primary">
                    3
                  </div>
                  <span className="text-sm">Download or share with team</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-4">
            </div>
          </div>
        </div>
      </main>
    </AppLayout>
  )
}
