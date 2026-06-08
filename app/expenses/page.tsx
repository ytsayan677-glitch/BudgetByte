'use client'

import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/app-layout'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { EXPENSE_CATEGORIES } from '@/lib/types'
import { formatDate } from '@/lib/utils'
import { Plus, Filter, Download, Trash2, Edit2 } from 'lucide-react'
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
import jsPDF from 'jspdf'

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState('')
  const [formData, setFormData] = useState({
    amount: '',
    category: 'Food & Dining',
    description: '',
  })
  const fetchExpenses = async () => {
  try {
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
    setExpenses(expenseData as any)
  } catch (error) {
    console.error('Error fetching expenses:', error)
  }
}
const handleDelete = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'expenses', id))

    setExpenses((prev) =>
      prev.filter((expense) => expense.id !== id)
    )
  } catch (error) {
    console.error('Delete Error:', error)
  }
}
const exportPDF = () => {
  const doc = new jsPDF()

  doc.setFontSize(18)
  doc.text('BudgetByte Expense Report', 20, 20)

  let y = 40

  expenses.forEach((expense, index) => {
    const description =
      expense.description ||
      expense.merchant ||
      'Expense'

    doc.text(
      `${index + 1}. ${description}`,
      20,
      y
    )

    doc.text(
  `Rs. ${expense.amount}`,
  120,
  y
)

    y += 10

    if (y > 270) {
      doc.addPage()
      y = 20
    }
  })

  doc.save('BudgetByte-Expenses.pdf')
}

useEffect(() => {
  const unsubscribe = auth.onAuthStateChanged((user) => {
    if (user) {
      fetchExpenses()
    }
  })

  return () => unsubscribe()
}, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.amount && formData.description) {
      const newExpense = {
  id: crypto.randomUUID(),
  userId: auth.currentUser?.uid,
  amount: parseFloat(formData.amount),
  category: formData.category,
  description: formData.description,
  date: new Date().toISOString(),
}
await addDoc(collection(db, 'expenses'), newExpense)
      await fetchExpenses()
      setFormData({ amount: '', category: 'Food & Dining', description: '' })
      setShowForm(false)
    }
  }

  const filteredExpenses = filter
    ? expenses.filter((e) => e.category === filter)
    : expenses

  const totalSpent = filteredExpenses.reduce((sum, e) => sum + e.amount, 0)

  return (
    <AppLayout>
      <Navbar />
      <main className="flex-1 p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
          <h1 className="text-4xl font-bold mb-2">
  Expense Tracker
</h1>
<p className="text-muted-foreground">
  Manage your daily spending, track expenses, and stay within your monthly budget.
</p>
          </div>
          <div className="flex gap-2">
            <Button
  variant="outline"
  className="gap-2"
  onClick={exportPDF}
>
  <Download size={18} />
  Export
</Button>
            <Button className="gap-2" onClick={() => setShowForm(!showForm)}>
              <Plus size={18} />
              Add Expense
            </Button>
          </div>
        </div>

        {/* Add Expense Form */}
        {showForm && (
          <div className="bg-card border border-border rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold mb-4">
  Add Expense Entry
</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Amount</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    placeholder="0.00"
                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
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
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <input
                    type="text"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="e.g. Swiggy Order, Rapido Ride, Metro Recharge"
                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit">Save Expense</Button>
                <Button variant="outline" type="button" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Stats and Filters */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div>
          <p className="text-sm text-muted-foreground mb-1">
  Total Expenses This Month
</p>
            <p className="text-3xl font-bold">
  ₹{totalSpent.toLocaleString('en-IN')}
</p>
          </div>
          <div className="flex gap-2 overflow-x-auto">
            <Button
              variant={filter === '' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('')}
            >
              All
            </Button>
            {EXPENSE_CATEGORIES.map((cat) => (
              <Button
                key={cat}
                variant={filter === cat ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {/* Expenses List */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="text-left px-6 py-4 font-semibold">Description</th>
                  <th className="text-left px-6 py-4 font-semibold">Category</th>
                  <th className="text-left px-6 py-4 font-semibold">Date</th>
                  <th className="text-right px-6 py-4 font-semibold">Amount</th>
                  <th className="text-right px-6 py-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredExpenses.length > 0 ? (
                  filteredExpenses.map((expense) => (
                    <tr key={expense.id} className="hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4">{expense.description}</td>
                      <td className="px-6 py-4">
                        <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                          {expense.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {formatDate(new Date(expense.date))}
                      </td>
                      <td className="px-6 py-4 text-right font-semibold">
  ₹{expense.amount.toLocaleString('en-IN')}
</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                            <Edit2 size={16} />
                          </Button>
                          <Button
  variant="ghost"
  size="icon"
  className="text-muted-foreground hover:text-destructive"
  onClick={() => handleDelete(expense.id)}
>
  <Trash2 size={16} />
</Button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                      No expenses found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </AppLayout>
  )
}
