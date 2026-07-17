'use client'

import Link from 'next/link'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import { Users, BookOpen, DollarSign, TrendingUp, AlertCircle, CheckCircle2, Sparkles, ShieldCheck, Activity, ArrowRight } from 'lucide-react'
import { useAuth } from '@/app/providers'

export default function AdminDashboard() {
  const { user } = useAuth()
  const stats = [
    { icon: Users, label: 'Total Users', value: '50,342', trend: '+12%' },
    { icon: BookOpen, label: 'Active Courses', value: '287', trend: '+8%' },
    { icon: DollarSign, label: 'Total Revenue', value: '$1.2M', trend: '+23%' },
    { icon: TrendingUp, label: 'Avg Rating', value: '4.7/5.0', trend: '+0.1' },
  ]

  const recentActivity = [
    { date: 'Today', activity: 'New course "AI Fundamentals" published', type: 'course', status: 'success' },
    { date: 'Today', activity: 'User "John Doe" submitted 2 support tickets', type: 'support', status: 'alert' },
    { date: 'Yesterday', activity: '1,250 new students enrolled', type: 'users', status: 'success' },
    { date: 'Yesterday', activity: 'Payment processing delayed for 45 users', type: 'payment', status: 'alert' },
    { date: '2 days ago', activity: 'Course "Python 101" flagged for review', type: 'course', status: 'warning' },
  ]

  const topInstructors = [
    { rank: 1, name: 'Sarah Chen', students: 8750, courses: 5, rating: 4.9 },
    { rank: 2, name: 'Mike Johnson', students: 6420, courses: 4, rating: 4.8 },
    { rank: 3, name: 'Dr. Aisha Patel', students: 5890, courses: 3, rating: 4.7 },
    { rank: 4, name: 'James Wilson', students: 4560, courses: 3, rating: 4.6 },
    { rank: 5, name: 'Emma Rodriguez', students: 3420, courses: 2, rating: 4.5 },
  ]

  const managementItems = [
    { href: '/admin/users', title: 'User Management', description: 'Manage accounts and permissions', icon: Users },
    { href: '/admin/courses', title: 'Course Moderation', description: 'Review and approve courses', icon: BookOpen },
    { href: '/admin/payments', title: 'Payment Management', description: 'Handle transactions and refunds', icon: DollarSign },
    { href: '/admin/reports', title: 'Reports & Analytics', description: 'View detailed analytics', icon: TrendingUp },
  ]

  const getStatusIcon = (status: string) => {
    if (status === 'success') return <CheckCircle2 className="h-4 w-4 text-green-500" />
    if (status === 'alert') return <AlertCircle className="h-4 w-4 text-red-500" />
    return <AlertCircle className="h-4 w-4 text-yellow-500" />
  }

  return (
    <DashboardLayout>
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="overflow-hidden rounded-[28px] border border-border/60 bg-gradient-to-br from-primary/12 via-background to-background p-8 shadow-[0_30px_80px_-30px_rgba(11,154,69,0.28)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-3 py-1 text-sm font-medium text-primary shadow-sm">
                <Sparkles className="h-4 w-4" />
                Platform command center
              </div>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Welcome back, {user?.name || 'Admin'}</h1>
                <p className="mt-2 text-base text-muted-foreground">Stay ahead of growth, performance, and student experience with a clear operational view.</p>
              </div>
            </div>
            <Button asChild className="w-fit bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/admin/reports">View analytics</Link>
            </Button>
          </div>
        </section>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <div key={i} className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <div className="rounded-full bg-primary/10 p-2">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <p className="text-3xl font-semibold tracking-tight">{stat.value}</p>
                <p className="mt-2 text-sm font-medium text-green-600">{stat.trend} this month</p>
              </div>
            )
          })}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
          <section className="rounded-[24px] border border-border/70 bg-card/80 p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Recent activity</h2>
                <p className="text-sm text-muted-foreground">Latest updates from the platform</p>
              </div>
              <button className="flex items-center gap-1 text-sm font-medium text-primary">
                See all <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-3 rounded-2xl border border-border/60 bg-background/70 p-4">
                  <div className="mt-0.5">{getStatusIcon(item.status)}</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{item.activity}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{item.date}</p>
                  </div>
                  <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary">
                    {item.type}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[24px] border border-border/70 bg-card/80 p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">System health</h2>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border border-border/60 bg-background/70 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">Uptime</p>
                  <span className="text-sm font-semibold text-green-600">99.98%</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">Stable across all learning environments.</p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background/70 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">Support queue</p>
                  <span className="text-sm font-semibold text-primary">24 open</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">Response time remains above target.</p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background/70 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">Live learners</p>
                  <span className="text-sm font-semibold text-primary">8,430</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">Engagement is strong across key cohorts.</p>
              </div>
            </div>
          </section>
        </div>

        <section className="rounded-[24px] border border-border/70 bg-card/80 p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Operations</h2>
              <p className="text-sm text-muted-foreground">Move quickly across the most important admin tasks.</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {managementItems.map((item) => {
              const Icon = item.icon
              return (
                <Link key={item.href} href={item.href}>
                  <div className="h-full rounded-2xl border border-border/60 bg-background/70 p-5 transition-all hover:border-primary hover:shadow-md">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        <section className="rounded-[24px] border border-border/70 bg-card/80 p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Top instructors</h2>
              <p className="text-sm text-muted-foreground">Recognized for strong course performance and student impact.</p>
            </div>
          </div>
          <div className="space-y-3">
            {topInstructors.map((instructor) => (
              <div key={instructor.rank} className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/70 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 font-semibold text-primary">
                    {instructor.rank}
                  </div>
                  <div>
                    <p className="font-medium">{instructor.name}</p>
                    <p className="text-sm text-muted-foreground">{instructor.courses} courses • {instructor.students.toLocaleString()} students</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-primary">★ {instructor.rating}</p>
                  <p className="text-xs text-muted-foreground">Average rating</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  )
}
