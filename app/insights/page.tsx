'use client'

import { AppLayout } from '@/components/app-layout'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { mockInsights } from '@/lib/mock-data'
import { Lightbulb, TrendingUp, AlertCircle, CheckCircle, Zap, Download } from 'lucide-react'

export default function InsightsPage() {
  const insights = mockInsights

  const getInsightIcon = (impact: string) => {
    switch (impact) {
      case 'positive':
        return <TrendingUp className="text-primary" size={24} />
      case 'negative':
        return <AlertCircle className="text-destructive" size={24} />
      default:
        return <Lightbulb className="text-accent" size={24} />
    }
  }

  return (
    <AppLayout>
      <Navbar />
      <main className="flex-1 p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">AI Insights</h1>
            <p className="text-muted-foreground">
  Get AI-powered insights to manage your monthly expenses, reduce unnecessary spending, and save more as a student.
</p>
          </div>
          <Button variant="outline" className="gap-2 w-full md:w-auto">
  <Zap size={18} />
  Generate AI Recommendations
</Button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Lightbulb className="text-primary" size={24} />
              </div>
              <div>
              <p className="text-sm text-muted-foreground">AI Recommendations</p>
                <p className="text-3xl font-bold">{insights.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <TrendingUp className="text-primary" size={24} />
              </div>
              <div>
              <p className="text-sm text-muted-foreground">Possible Monthly Savings</p>
                <p className="text-3xl font-bold">₹2,450</p>
              </div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <CheckCircle className="text-primary" size={24} />
              </div>
              <div>
              <p className="text-sm text-muted-foreground">Analysis Updated</p>
                <p className="text-3xl font-bold">Today</p>
              </div>
            </div>
          </div>
        </div>

        {/* Insights List */}
        <div className="space-y-4">
          {insights.map((insight) => (
            <div
              key={insight.id}
              className={`border rounded-xl p-6 ${
                insight.impact === 'negative'
                  ? 'bg-destructive/5 border-destructive/20'
                  : insight.impact === 'positive'
                    ? 'bg-primary/5 border-primary/20'
                    : 'bg-accent/5 border-accent/20'
              }`}
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0 pt-1">
                  {getInsightIcon(insight.impact)}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">{insight.title}</h3>
                  <p className="text-muted-foreground mb-3">{insight.description}</p>
                  <div className="bg-background/50 rounded-lg p-4 mb-4 border border-border/50">
                    <p className="text-sm font-medium mb-1">Recommendation</p>
                    <p className="text-sm text-muted-foreground">{insight.recommendation}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                    <Button size="sm" variant="outline" className="text-muted-foreground">
                      Dismiss
                    </Button>
                  </div>
                </div>
                <div className="flex-shrink-0 text-right">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      insight.impact === 'positive'
                        ? 'bg-primary/20 text-primary'
                        : insight.impact === 'negative'
                          ? 'bg-destructive/20 text-destructive'
                          : 'bg-accent/20 text-accent'
                    }`}
                  >
                    {insight.impact.charAt(0).toUpperCase() + insight.impact.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pro Features */}
        <div className="mt-12 bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-xl p-8">
          <div className="max-w-2xl">
          <h3 className="text-2xl font-bold mb-4">
  Want Advanced Financial Insights?
</h3>
            <div className="text-muted-foreground mb-6">
  <p>Upgrade to Pro to get:</p>

  <li className="flex items-center gap-2">
  <CheckCircle size={18} className="text-primary flex-shrink-0" />
  <span>Predict month-end expenses before exceeding your budget</span>
</li>

<li className="flex items-center gap-2">
  <CheckCircle size={18} className="text-primary flex-shrink-0" />
  <span>Track spending on Swiggy, Zomato, Rapido, Ola and other daily expenses</span>
</li>

<li className="flex items-center gap-2">
  <CheckCircle size={18} className="text-primary flex-shrink-0" />
  <span>Personalized savings plans for college students and hostel residents</span>
</li>

<li className="flex items-center gap-2">
  <CheckCircle size={18} className="text-primary flex-shrink-0" />
  <span>Weekly AI reports with spending trends and budget alerts</span>
</li>
                </div>
            <Button className="gap-2">
              Upgrade to Pro
            </Button>
          </div>
        </div>
      </main>
    </AppLayout>
  )
}
