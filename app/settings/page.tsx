'use client'

import { AppLayout } from '@/components/app-layout'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Bell, Lock, User, Smartphone, LogOut } from 'lucide-react'

export default function SettingsPage() {
  return (
    <AppLayout>
      <Navbar />
      <main className="flex-1 p-6 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Settings</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>

        {/* Settings Sections */}
        <div className="max-w-2xl space-y-6">
          {/* Profile Settings */}
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <User className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Profile Settings</h3>
                <p className="text-sm text-muted-foreground">Manage your account information</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  defaultValue="John Doe"
                  className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  defaultValue="john@example.com"
                  className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Avatar</label>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold">
                    JD
                  </div>
                  <Button variant="outline">Change Avatar</Button>
                </div>
              </div>
              <Button className="w-full">Save Changes</Button>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Lock className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Security</h3>
                <p className="text-sm text-muted-foreground">Manage your password and security settings</p>
              </div>
            </div>
            <div className="space-y-4">
              <Button variant="outline" className="w-full justify-start">
                Change Password
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Two-Factor Authentication
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Active Sessions
              </Button>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Bell className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Notifications</h3>
                <p className="text-sm text-muted-foreground">Control how you receive updates</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Budget Alerts', description: 'Get notified when you exceed budget limits' },
                { label: 'Weekly Summary', description: 'Receive weekly spending summary' },
                { label: 'New Insights', description: 'Get notified about new AI insights' },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile App */}
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Smartphone className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Mobile App</h3>
                <p className="text-sm text-muted-foreground">Download our mobile app for on-the-go expense tracking</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Download iOS</Button>
              <Button variant="outline">Download Android</Button>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-2">Danger Zone</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Irreversible and destructive actions
            </p>
            <Button variant="outline" className="text-destructive hover:bg-destructive/10">
              Delete Account
            </Button>
          </div>

          {/* Logout */}
          <Button variant="outline" className="w-full justify-start text-destructive hover:bg-destructive/10 gap-2">
            <LogOut size={18} />
            Logout
          </Button>
        </div>
      </main>
    </AppLayout>
  )
}
