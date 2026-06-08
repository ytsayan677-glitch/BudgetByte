'use client'

import { User, Bell, Settings, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Navbar({ userName = 'Sayan Karmakar' }: { userName?: string }) {
  return (
    <nav className="bg-card border-b border-border sticky top-0 z-40">
      <div className="flex items-center justify-between px-6 py-4">
        <div></div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="relative">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
          </Button>
          <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium">{userName}</span>
            <span className="text-xs text-muted-foreground">Premium</span>
          </div>
        </div>
      </div>
    </nav>
  )
}
