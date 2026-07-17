'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Save, Globe, Mail, Shield, Bell, Database, Lock, ChevronRight } from 'lucide-react'

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    platformName: 'Kool Tech Academy',
    platformEmail: 'admin@kooltech.com',
    welcomeEmails: true,
    courseCompletionEmails: false,
    twoFactorAuth: false,
  })

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setSettings(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = () => {
    // Save settings logic here
    console.log('Settings saved:', settings)
  }

  return (
    <div className="mx-auto max-w-4xl flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your platform settings</p>
      </div>

      <div className="space-y-6">
        {/* General Settings */}
        <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-full bg-blue-500/10 p-2">
              <Globe className="h-5 w-5 text-blue-500" />
            </div>
            <h2 className="text-lg font-semibold">General Settings</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Platform Name</label>
              <input
                type="text"
                name="platformName"
                value={settings.platformName}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Platform Email</label>
              <input
                type="email"
                name="platformEmail"
                value={settings.platformEmail}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Email Settings */}
        <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-full bg-purple-500/10 p-2">
              <Mail className="h-5 w-5 text-purple-500" />
            </div>
            <h2 className="text-lg font-semibold">Email Settings</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-border/40">
              <div>
                <p className="font-medium">Welcome Emails</p>
                <p className="text-sm text-muted-foreground">Send welcome emails to new users</p>
              </div>
              <button
                onClick={() => handleToggle('welcomeEmails')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.welcomeEmails ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.welcomeEmails ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-border/40">
              <div>
                <p className="font-medium">Course Completion</p>
                <p className="text-sm text-muted-foreground">Send email when user completes a course</p>
              </div>
              <button
                onClick={() => handleToggle('courseCompletionEmails')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.courseCompletionEmails ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.courseCompletionEmails ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-full bg-red-500/10 p-2">
              <Shield className="h-5 w-5 text-red-500" />
            </div>
            <h2 className="text-lg font-semibold">Security</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-border/40">
              <div>
                <p className="font-medium">Two-Factor Authentication</p>
                <p className="text-sm text-muted-foreground">Enforce 2FA for all admin accounts</p>
              </div>
              <button
                onClick={() => handleToggle('twoFactorAuth')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.twoFactorAuth ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <Button variant="outline" className="w-full justify-center">
              <Lock className="mr-2 h-4 w-4" />
              Change Password
            </Button>

            <Button variant="outline" className="w-full justify-center text-red-500 border-red-200 hover:bg-red-50">
              <Database className="mr-2 h-4 w-4" />
              Export Data
            </Button>
          </div>
        </div>

        {/* Save Button */}
        <Button 
          onClick={handleSave}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3"
        >
          <Save className="mr-2 h-4 w-4" />
          Save Settings
        </Button>
      </div>
    </div>
  )
}