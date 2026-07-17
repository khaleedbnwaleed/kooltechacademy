'use client'

import Link from 'next/link'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Lock, Bell, Eye } from 'lucide-react'
import { useState } from 'react'

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    courseUpdates: true,
    weeklyDigest: true,
    communityMessages: false,
    twoFactorAuth: false,
    darkMode: true,
  })

  const handleToggle = (key: string) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  return (
    <DashboardLayout userRole="student" userName="Sarah">
      <div className="max-w-2xl space-y-8">
        {/* Header */}
        <div>
          <Link href="/profile" className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to Profile
          </Link>
          <h1 className="text-3xl font-bold mb-2">Settings</h1>
          <p className="text-muted-foreground">Manage your account preferences</p>
        </div>

        {/* Security Settings */}
        <div className="rounded-lg border border-border bg-card p-8">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Lock className="h-5 w-5 text-primary" />
            Security
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div>
                <p className="font-medium">Two-Factor Authentication</p>
                <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
              </div>
              <button
                onClick={() => handleToggle('twoFactorAuth')}
                className={`h-6 w-11 rounded-full transition-colors ${
                  settings.twoFactorAuth ? 'bg-primary' : 'bg-muted'
                }`}
              />
            </div>
            <Button variant="outline" className="w-full">
              Change Password
            </Button>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="rounded-lg border border-border bg-card p-8">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            Notifications
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-muted-foreground">Receive email updates from courses</p>
              </div>
              <button
                onClick={() => handleToggle('emailNotifications')}
                className={`h-6 w-11 rounded-full transition-colors ${
                  settings.emailNotifications ? 'bg-primary' : 'bg-muted'
                }`}
              />
            </div>
            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div>
                <p className="font-medium">Push Notifications</p>
                <p className="text-sm text-muted-foreground">Get browser push notifications</p>
              </div>
              <button
                onClick={() => handleToggle('pushNotifications')}
                className={`h-6 w-11 rounded-full transition-colors ${
                  settings.pushNotifications ? 'bg-primary' : 'bg-muted'
                }`}
              />
            </div>
            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div>
                <p className="font-medium">Course Updates</p>
                <p className="text-sm text-muted-foreground">New lessons and course announcements</p>
              </div>
              <button
                onClick={() => handleToggle('courseUpdates')}
                className={`h-6 w-11 rounded-full transition-colors ${
                  settings.courseUpdates ? 'bg-primary' : 'bg-muted'
                }`}
              />
            </div>
            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div>
                <p className="font-medium">Weekly Digest</p>
                <p className="text-sm text-muted-foreground">Summary of your learning progress</p>
              </div>
              <button
                onClick={() => handleToggle('weeklyDigest')}
                className={`h-6 w-11 rounded-full transition-colors ${
                  settings.weeklyDigest ? 'bg-primary' : 'bg-muted'
                }`}
              />
            </div>
            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div>
                <p className="font-medium">Community Messages</p>
                <p className="text-sm text-muted-foreground">Messages from community members</p>
              </div>
              <button
                onClick={() => handleToggle('communityMessages')}
                className={`h-6 w-11 rounded-full transition-colors ${
                  settings.communityMessages ? 'bg-primary' : 'bg-muted'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Display Settings */}
        <div className="rounded-lg border border-border bg-card p-8">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Eye className="h-5 w-5 text-primary" />
            Display
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div>
                <p className="font-medium">Dark Mode</p>
                <p className="text-sm text-muted-foreground">Use dark theme for the interface</p>
              </div>
              <button
                onClick={() => handleToggle('darkMode')}
                className={`h-6 w-11 rounded-full transition-colors ${
                  settings.darkMode ? 'bg-primary' : 'bg-muted'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-8">
          <h2 className="text-xl font-bold mb-4 text-destructive">Danger Zone</h2>
          <p className="text-sm text-muted-foreground mb-4">
            These actions are irreversible. Please be careful.
          </p>
          <div className="space-y-3">
            <Button variant="outline" className="w-full text-destructive hover:bg-destructive/10">
              Download My Data
            </Button>
            <Button variant="outline" className="w-full text-destructive hover:bg-destructive/10">
              Delete Account
            </Button>
          </div>
        </div>

        {/* Save Button */}
        <Button className="w-full bg-primary hover:bg-primary/90">
          Save Changes
        </Button>
      </div>
    </DashboardLayout>
  )
}
