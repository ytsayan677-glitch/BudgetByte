'use client'

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface SpendingCardProps {
  label: string
  amount: number
  change: number
  icon?: React.ReactNode
  highlight?: boolean
  delay?: number
}

export function SpendingCard({ label, amount, change, icon, highlight, delay = 0 }: SpendingCardProps) {
  const isPositive = change >= 0
  
  return (
    <motion.div
      className={`rounded-xl border p-6 cursor-pointer ${
        highlight
          ? 'bg-gradient-to-br from-primary/10 to-secondary/5 border-primary/30'
          : 'bg-card border-border hover:border-primary/30 transition-colors'
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
    >
      <motion.div className="flex items-start justify-between mb-4">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-muted-foreground">{label}</span>
          <motion.span
            className="text-3xl font-bold"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: delay + 0.2 }}
          >
            ₹{amount.toLocaleString('en-IN')}
          </motion.span>
        </div>
        {icon && (
          <motion.div
            className="text-primary"
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, delay: delay + 0.1 }}
          >
            {icon}
          </motion.div>
        )}
      </motion.div>
      <motion.div
        className="flex items-center gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: delay + 0.3 }}
      >
        {isPositive ? (
          <TrendingUp size={16} className="text-destructive" />
        ) : (
          <TrendingDown size={16} className="text-primary" />
        )}
        <span className={`text-sm font-medium ${isPositive ? 'text-destructive' : 'text-primary'}`}>
          {Math.abs(change)}% {isPositive ? 'increase' : 'decrease'}
        </span>
        <span className="text-xs text-muted-foreground">vs last month</span>
      </motion.div>
    </motion.div>
  )
}
