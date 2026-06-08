'use client'

import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/app-layout'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Plus, AlertCircle, CheckCircle } from 'lucide-react'
import { EXPENSE_CATEGORIES } from '@/lib/types'
import {
  addDoc,
  collection,
  getDocs,
  query,
  where,
  deleteDoc,
  doc
} from 'firebase/firestore'

import { auth, db } from '@/lib/firebase'

export default function BudgetsPage() {
  const [budgets, setBudgets] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    category: 'Food & Canteen',
    limit: '',
  })
  const fetchBudgets = async () => {
  try {
    const user = auth.currentUser

    if (!user) return

    const q = query(
      collection(db, 'budgets'),
      where('userId', '==', user.uid)
    )

    const snapshot = await getDocs(q)

    const budgetData = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))

    setBudgets(budgetData as any)
  } catch (error) {
    console.error('Error fetching budgets:', error)
  }
}
useEffect(() => {
  const unsubscribe = auth.onAuthStateChanged((user) => {
    if (user) {
      fetchBudgets()
    }
  })

  return () => unsubscribe()
}, [])
const handleDeleteBudget = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'budgets', id))

    setBudgets((prev) =>
      prev.filter((budget) => budget.id !== id)
    )
  } catch (error) {
    console.error('Delete Error:', error)
  }
}

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.limit) {
      const newBudget = {
  userId: auth.currentUser?.uid,
  category: formData.category,
  limit: parseFloat(formData.limit),
  spent: 0,
  month: new Date().toISOString().slice(0, 7),
}

await addDoc(collection(db, 'budgets'), newBudget)

await fetchBudgets()
      setFormData({ category: 'Food & Canteen', limit: '' })
      setShowForm(false)
    }
  }

  const getBudgetStatus = (spent: number, limit: number) => {
    const percentage = (spent / limit) * 100
    if (percentage >= 90) return { status: 'critical', color: 'text-destructive' }
    if (percentage >= 75) return { status: 'warning', color: 'text-accent' }
    return { status: 'good', color: 'text-primary' }
  }

  return (
    <AppLayout>
      <Navbar />
      <main className="flex-1 p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
          <h1 className="text-4xl font-bold mb-2">Budget Planner</h1>
          <p className="text-muted-foreground">
  Plan your monthly budget and monitor your spending habits.
</p>
          </div>
          <Button className="gap-2 w-full md:w-auto" onClick={() => setShowForm(!showForm)}>
  <Plus size={18} />
  Set Budget
</Button>
        </div>

        {/* Create Budget Form */}
        {showForm && (
          <div className="bg-card border border-border rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold mb-4">Set Monthly Budget</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {EXPENSE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Monthly Limit</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.limit}
                    onChange={(e) => setFormData({ ...formData, limit: e.target.value })}
                    placeholder="5000"
                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              <div className="flex gap-2">
              <Button type="submit">
  Save Budget
</Button>
                <Button variant="outline" type="button" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Budget Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {budgets.map((budget) => {
            const percentage = (budget.spent / budget.limit) * 100
            const { status, color } = getBudgetStatus(budget.spent, budget.limit)
            const remaining = Math.max(0, budget.limit - budget.spent)

            return (
              <div key={budget.id} className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold">{budget.category}</h3>
                    <p className="text-sm text-muted-foreground">Monthly spending limit</p>
                  </div>
                  <div className={color}>
                    {status === 'good' && <CheckCircle size={24} />}
                    {status !== 'good' && <AlertCircle size={24} />}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Spent</span>
                    <span className="text-sm font-semibold">
  ₹{budget.spent.toLocaleString('en-IN')}
</span>
                  </div>

                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        status === 'critical'
                          ? 'bg-destructive'
                          : status === 'warning'
                            ? 'bg-accent'
                            : 'bg-primary'
                      }`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{Math.round(percentage)}% spent</span>
                    <span className="font-medium">
  ₹{remaining.toLocaleString('en-IN')} remaining
</span>
                  </div>

                  <div className="pt-4 border-t border-border flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      Edit
                    </Button>
                    <Button
  variant="outline"
  size="sm"
  className="flex-1 text-destructive hover:bg-destructive/10"
  onClick={() => handleDeleteBudget(budget.id)}
>
  Delete
</Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {budgets.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No budgets created yet</p>
            <Button onClick={() => setShowForm(true)}>Create Your First Budget</Button>
          </div>
        )}
      </main>
    </AppLayout>
  )
}
