'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import {
  BarChart3,
  Zap,
  Shield,
  TrendingUp,
  ArrowRight,
  Check,
  Lock,
  Users,
  Award,
} from 'lucide-react'
import Image from 'next/image'

export default function LandingPage() {
  const features = [
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Smart Analytics',
      description: 'Get detailed insights into your spending patterns with AI-powered analysis',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Real-time Tracking',
      description: 'Track expenses instantly with our intuitive mobile and web interface',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Secure & Private',
      description: 'Your financial data is encrypted and protected with enterprise-grade security',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Budget Planning',
      description: 'Create smart budgets and get real-time alerts when you exceed limits',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Navigation */}
      <nav className="bg-card/50 backdrop-blur-md border-b border-border/50 sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Image
  src="/logo.jpeg"
  alt="BudgetByte Logo"
  width={40}
  height={40}
  className="rounded-lg"
/>
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            BudgetByte
            </span>
          </motion.div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="hover:bg-primary/10">
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-shadow">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <motion.div
          className="text-center space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="space-y-4">
            <motion.h1
              className="text-5xl md:text-7xl font-bold text-balance leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Take Control of Your{' '}
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-pulse-soft">
                Finances
              </span>
            </motion.h1>
            <motion.p
              className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              BudgetByte uses artificial intelligence to help you understand your spending, optimize your budget, and
              build better financial habits—without the judgment.
            </motion.p>
          </div>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link href="/signup">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-accent shadow-lg">
                  Start Free Trial <ArrowRight size={18} />
                </Button>
              </motion.div>
            </Link>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" variant="outline" className="hover:bg-primary/5">
                Watch Demo
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Trust Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Users, label: '500K+ Users', value: 'Trust Us' },
              { icon: Lock, label: 'Bank-Level Security', value: 'Your Data Safe' },
              { icon: Award, label: 'Built by Gen Z', value: 'For You' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="flex items-center gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="font-semibold text-foreground">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">Why Choose BudgetByte?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to master your finances in one intelligent platform
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true }}
            >
              <div className="text-primary mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-card/30 rounded-3xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">Simple Pricing</h2>
          <p className="text-muted-foreground text-lg">Choose the plan that works best for you</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: 'Starter',
              price: 'Free',
              features: ['Basic expense tracking', 'Monthly reports', 'Up to 10 categories'],
            },
            {
              name: 'Pro',
              price: '₹500',
              period: '/month',
              popular: true,
              features: [
                'Unlimited expenses',
                'AI insights',
                'Budget alerts',
                'Receipt scanning',
                'Priority support',
              ],
            },
            {
              name: 'Business',
              price: '₹3000',
              period: '/month',
              features: [
                'All Pro features',
                'Team collaboration',
                'Advanced analytics',
                'Custom reports',
                'Dedicated account manager',
              ],
            },
          ].map((plan: any, idx) => (
            <motion.div
              key={idx}
              className={`rounded-xl border p-8 transition-all ₹{
                plan.popular
                  ? 'border-primary bg-gradient-to-br from-primary/10 to-accent/10 ring-1 ring-primary shadow-xl'
                  : 'border-border hover:border-primary/30'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
            >
              {plan.popular && (
                <motion.span
                  className="inline-block bg-gradient-to-r from-primary to-accent text-primary-foreground text-sm font-semibold px-3 py-1 rounded-full mb-4"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 + 0.2 }}
                  viewport={{ once: true }}
                >
                  Most Popular
                </motion.span>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
              </div>
              <Button
                className={`w-full mb-8 ₹{
                  plan.popular ? 'bg-gradient-to-r from-primary to-accent' : 'hover:bg-primary/10'
                }`}
                variant={plan.popular ? 'default' : 'outline'}
              >
                Get Started
              </Button>
              <ul className="space-y-3">
                {plan.features.map((feature: string, idx: number) => (
                  <motion.li
                    key={idx}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <Check size={18} className="text-primary flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-8">
        <motion.h2
          className="text-4xl font-bold"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Ready to transform your finances?
        </motion.h2>
        <motion.p
          className="text-xl text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Join thousands of Gen Z users who are already taking control with BudgetByte
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Link href="/signup">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-accent shadow-lg">
                Start Your Free Trial <ArrowRight size={18} />
              </Button>
            </motion.div>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Image
  src="/logo.jpeg"
  alt="BudgetByte Logo"
  width={40}
  height={40}
  className="rounded-lg"
/>
                <span className="font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                BudgetByte
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Intelligent expense management for Gen Z
              </p>
            </motion.div>
            {[
              {
                title: 'Product',
                links: ['Features', 'Security', 'Pricing', 'FAQ'],
              },
              {
                title: 'Company',
                links: ['About', 'Blog', 'Careers', 'Contact'],
              },
              {
                title: 'Legal',
                links: ['Privacy', 'Terms', 'Cookie Policy', 'Status'],
              },
            ].map((col, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="font-semibold mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link, idx) => (
                    <li key={idx}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <div className="border-t border-border pt-8">
            <p className="text-sm text-muted-foreground text-center">
              © 2026 BudgetByte. Made for Gen Z, by Gen Z. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

