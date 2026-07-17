'use client'

import { BarChart3, TrendingUp, Users, BookOpen, DollarSign, ArrowUp, ArrowDown } from 'lucide-react'

export default function AdminAnalytics() {
  return (
    <div className="mx-auto max-w-7xl flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">View platform analytics and insights</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Total Revenue</p>
            <div className="rounded-full bg-green-500/10 p-2">
              <DollarSign className="h-5 w-5 text-green-500" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold">$12,847</p>
          <div className="mt-2 flex items-center gap-1 text-sm text-green-500">
            <ArrowUp className="h-4 w-4" />
            +23% this month
          </div>
        </div>

        <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Total Users</p>
            <div className="rounded-full bg-blue-500/10 p-2">
              <Users className="h-5 w-5 text-blue-500" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold">50,342</p>
          <div className="mt-2 flex items-center gap-1 text-sm text-green-500">
            <ArrowUp className="h-4 w-4" />
            +12% this month
          </div>
        </div>

        <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Total Courses</p>
            <div className="rounded-full bg-purple-500/10 p-2">
              <BookOpen className="h-5 w-5 text-purple-500" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold">287</p>
          <div className="mt-2 flex items-center gap-1 text-sm text-green-500">
            <ArrowUp className="h-4 w-4" />
            +8% this month
          </div>
        </div>

        <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Avg Rating</p>
            <div className="rounded-full bg-yellow-500/10 p-2">
              <TrendingUp className="h-5 w-5 text-yellow-500" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold">4.7/5.0</p>
          <div className="mt-2 flex items-center gap-1 text-sm text-green-500">
            <ArrowUp className="h-4 w-4" />
            +0.1 this month
          </div>
        </div>
      </div>

      {/* Coming Soon */}
      <div className="rounded-2xl border border-border/70 bg-card/80 p-12 text-center">
        <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold">Analytics Dashboard</h3>
        <p className="text-muted-foreground">Detailed charts and graphs coming soon</p>
      </div>
    </div>
  )
}