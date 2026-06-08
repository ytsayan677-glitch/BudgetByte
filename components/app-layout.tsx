'use client'

import { ReactNode } from 'react'
import { Sidebar } from './sidebar'

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="min-h-screen flex flex-col">
          {children}
        </div>
      </main>
    </div>
  )
}
