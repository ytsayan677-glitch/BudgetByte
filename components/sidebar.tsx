'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Menu,
  X,
  LayoutDashboard,
  TrendingUp,
  Wallet,
  BarChart3,
  FileText,
  Settings,
  LogOut,
  PlusCircle,
  Receipt,
} from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { signOut } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { useRouter } from 'next/navigation'

export function Sidebar() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/expenses', label: 'Expenses', icon: TrendingUp },
    { href: '/budgets', label: 'Budgets', icon: Wallet },
    { href: '/insights', label: 'AI Insights', icon: BarChart3 },
    { href: '/reports', label: 'Reports', icon: FileText },
    { href: '/receipt-scanner', label: 'Receipt Scanner', icon: Receipt },
  ]

  const bottomItems = [
    { href: '/settings', label: 'Settings', icon: Settings },
  ]

  const NavLink = ({
    href,
    label,
    icon: Icon,
  }: {
    href: string
    label: string
    icon: any
  }) => (
    <Link href={href}>
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
          isActive(href)
            ? 'bg-primary text-primary-foreground'
            : 'text-foreground hover:bg-muted'
        }`}
      >
        <Icon size={20} />
        <span className="font-medium">{label}</span>
      </div>
    </Link>
  )

  const LogoSection = () => (
    <div className="flex items-center gap-3 mb-8">
      <Image
        src="/logo.jpeg"
        alt="BudgetByte"
        width={50}
        height={50}
        className="rounded-xl object-cover"
      />

      <div className="flex flex-col">
        <span className="font-bold text-lg">BudgetByte</span>
        <span className="text-xs text-muted-foreground">
          Smart Budgeting for Students
        </span>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col w-64 bg-card border-r border-border h-screen sticky top-0">
        <div className="p-6">
          <LogoSection />

          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink key={item.href} {...item} />
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-border flex flex-col gap-2">
          {bottomItems.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}

          <Button
  variant="outline"
  className="w-full justify-start gap-2 text-destructive hover:bg-destructive/10"
  onClick={async () => {
    await signOut(auth)
    router.push('/login')
  }}
>
  <LogOut size={18} />
  Logout
</Button>
        </div>
      </div>

      {/* Mobile Toggle */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          className="rounded-full w-14 h-14 shadow-lg"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </div>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute left-0 top-0 bottom-0 w-64 bg-card border-r border-border overflow-y-auto">
            <div className="p-6">
              <LogoSection />

              <Button className="w-full gap-2 mb-8">
                <PlusCircle size={18} />
                Add Expense
              </Button>

              <nav className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <NavLink key={item.href} {...item} />
                ))}
              </nav>
            </div>

            <div className="mt-auto p-6 border-t border-border flex flex-col gap-2">
              {bottomItems.map((item) => (
                <NavLink key={item.href} {...item} />
              ))}

              <Button
                variant="outline"
                className="w-full justify-start gap-2 text-destructive hover:bg-destructive/10"
              >
                <LogOut size={18} />
                Logout
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}