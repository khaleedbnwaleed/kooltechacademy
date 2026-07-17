'use client'

import Link from 'next/link'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import { Mail, Phone, MapPin, Calendar, Edit2, LogOut } from 'lucide-react'
import { useAuth } from '@/app/providers'

export default function ProfilePage() {
  const { user, logout } = useAuth()
  
  const profileData = {
    name: user?.name || 'User',
    email: user?.email || 'user@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    joinDate: 'January 15, 2024',
    bio: 'Tech learner passionate about advancing skills.',
    role: user?.role === 'instructor' ? 'Instructor' : user?.role === 'admin' ? 'Admin' : 'Student',
    profileImage: '👤',
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Profile Header */}
        <div className="rounded-lg border border-border bg-card p-8">
          <div className="flex items-start justify-between gap-6 mb-6">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-5xl">
                {profileData.profileImage}
              </div>
              <div>
                <h1 className="text-3xl font-bold">{profileData.name}</h1>
                <p className="text-primary font-medium">{profileData.role}</p>
              </div>
            </div>
            <Button asChild variant="outline">
              <Link href="/settings">
                <Edit2 className="h-4 w-4 mr-2" />
                Edit Profile
              </Link>
            </Button>
          </div>
          <p className="text-muted-foreground mb-6">{profileData.bio}</p>
        </div>

        {/* Contact Information */}
        <div className="rounded-lg border border-border bg-card p-8">
          <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{profileData.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">{profileData.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium">{profileData.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Member Since</p>
                <p className="font-medium">{profileData.joinDate}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Account Actions */}
        <div className="rounded-lg border border-border bg-card p-8">
          <h2 className="text-2xl font-bold mb-4">Account</h2>
          <div className="space-y-3">
            <Button asChild variant="outline" className="w-full">
              <Link href="/settings">Security Settings</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href="/settings">Notification Preferences</Link>
            </Button>
            <Button onClick={logout} variant="outline" className="w-full text-destructive hover:bg-destructive/10">
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
