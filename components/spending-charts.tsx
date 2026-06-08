'use client'

import { PieChart, Pie, Cell, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

interface CategoryData {
  name: string
  value: number
}

interface TrendData {
  name: string
  amount: number
}

const COLORS = ['oklch(0.48 0.2 264)', 'oklch(0.65 0.15 280)', 'oklch(0.62 0.18 310)', 'oklch(0.72 0.12 240)', 'oklch(0.58 0.16 270)']

interface SpendingChartsProps {
  categoryData?: CategoryData[]
  trendData?: TrendData[]
}

export function SpendingCharts({ 
  categoryData = [
      { name: 'Food & Canteen', value: 3200 },
      { name: 'Travel & Commute', value: 1800 },
      { name: 'Recharge', value: 950 },
      { name: 'Education', value: 1100 },
      { name: 'Other', value: 500 },
  ],
  trendData = [
    { name: 'Week 1', amount: 1200 },
    { name: 'Week 2', amount: 1450 },
    { name: 'Week 3', amount: 1800 },
    { name: 'Week 4', amount: 753 },
  ]
}: SpendingChartsProps) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Category Breakdown */}
      <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="text-lg font-semibold mb-6">
  Monthly Expense Breakdown
</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ₹${value}`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {categoryData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Weekly Trend */}
      <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="text-lg font-semibold mb-6">
  Weekly Spending Trend
</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip
  formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Amount']}
  contentStyle={{
    backgroundColor: 'var(--color-card)',
    border: '1px solid var(--color-border)',
    color: 'var(--color-foreground)'
  }}
/>
            <Bar dataKey="amount" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
