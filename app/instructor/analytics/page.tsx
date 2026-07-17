'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import {
  TrendingUp,
  Users,
  BookOpen,
  DollarSign,
  Star,
  Award,
  Clock,
  BarChart3,
  Calendar,
  Download,
  Filter,
  ArrowUp,
  ArrowDown,
  ChevronDown,
  Eye,
  UserCheck,
  GraduationCap,
  Activity,
  Sparkles,
  Target,
  Zap,
  LineChart
} from 'lucide-react'

export default function InstructorAnalyticsPage() {
  const [timeRange, setTimeRange] = useState('This Month')

  const stats = [
    { 
      label: 'Total Students', 
      value: '342', 
      change: '+12%', 
      positive: true,
      icon: Users,
      color: 'bg-blue-500/10 text-blue-500'
    },
    { 
      label: 'Total Revenue', 
      value: '$12,847', 
      change: '+23%', 
      positive: true,
      icon: DollarSign,
      color: 'bg-green-500/10 text-green-500'
    },
    { 
      label: 'Avg Rating', 
      value: '4.8/5.0', 
      change: '+0.2', 
      positive: true,
      icon: Star,
      color: 'bg-yellow-500/10 text-yellow-500'
    },
    { 
      label: 'Courses Published', 
      value: '5', 
      change: '+2', 
      positive: true,
      icon: BookOpen,
      color: 'bg-purple-500/10 text-purple-500'
    },
  ]

  const coursePerformance = [
    { 
      name: 'React Advanced Patterns', 
      students: 12450, 
      revenue: '$2,450', 
      rating: 4.8,
      completion: 78,
      growth: '+12%'
    },
    { 
      name: 'Full-Stack Web Development', 
      students: 8930, 
      revenue: '$1,890', 
      rating: 4.7,
      completion: 65,
      growth: '+8%'
    },
    { 
      name: 'AI & Machine Learning Basics', 
      students: 15670, 
      revenue: '$2,100', 
      rating: 4.9,
      completion: 72,
      growth: '+18%'
    },
  ]

  const recentActivities = [
    { id: 1, activity: 'New student enrolled in React Advanced', time: '2 hours ago', type: 'enrollment' },
    { id: 2, activity: 'Course review: 5 stars on Full-Stack Web', time: '5 hours ago', type: 'review' },
    { id: 3, activity: 'Student completed AI & ML Basics', time: '1 day ago', type: 'completion' },
    { id: 4, activity: 'New quiz added to React Advanced', time: '2 days ago', type: 'update' },
  ]

  const monthlyData = [
    { month: 'Jan', students: 280, revenue: 2400 },
    { month: 'Feb', students: 320, revenue: 2800 },
    { month: 'Mar', students: 250, revenue: 2100 },
    { month: 'Apr', students: 380, revenue: 3200 },
    { month: 'May', students: 350, revenue: 2900 },
    { month: 'Jun', students: 420, revenue: 3500 },
  ]

  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue))
  const maxStudents = Math.max(...monthlyData.map(d => d.students))

  const getStatusColor = (value: string) => {
    if (value.startsWith('+')) return 'text-green-500'
    return 'text-red-500'
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-purple-500/10 p-2.5">
                <TrendingUp className="h-6 w-6 text-purple-500" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
                <p className="text-muted-foreground">Track your course performance and student engagement</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Calendar className="mr-2 h-4 w-4" />
              {timeRange}
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <div key={i} className="rounded-2xl border border-border/70 bg-card/80 p-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <div className={`rounded-full ${stat.color} p-2`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-3 text-2xl font-bold">{stat.value}</p>
                <div className="mt-2 flex items-center gap-1 text-sm">
                  {stat.positive ? (
                    <ArrowUp className="h-4 w-4 text-green-500" />
                  ) : (
                    <ArrowDown className="h-4 w-4 text-red-500" />
                  )}
                  <span className={stat.positive ? 'text-green-500' : 'text-red-500'}>
                    {stat.change}
                  </span>
                  <span className="text-muted-foreground">vs last month</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Charts Section */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Revenue Chart */}
          <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Revenue Overview</h2>
                <p className="text-sm text-muted-foreground">Monthly revenue trend</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-sm">
                  <div className="h-2 w-2 rounded-full bg-primary"></div>
                  <span className="text-muted-foreground">Revenue</span>
                </div>
              </div>
            </div>
            <div className="h-48 flex items-end gap-2">
              {monthlyData.map((data, i) => {
                const height = (data.revenue / maxRevenue) * 100
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                    <div className="w-full bg-primary/20 rounded-t-sm transition-all duration-500 hover:bg-primary/30" style={{ height: `${height}px` }}>
                      <div className="w-full bg-primary rounded-t-sm transition-all duration-500" style={{ height: `${height * 0.8}px` }} />
                    </div>
                    <span className="text-xs text-muted-foreground">{data.month}</span>
                  </div>
                )
              })}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-4 text-sm">
              <span className="text-muted-foreground">Total Revenue</span>
              <span className="font-semibold">$16,900</span>
            </div>
          </div>

          {/* Students Chart */}
          <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Student Growth</h2>
                <p className="text-sm text-muted-foreground">Monthly student enrollment</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-sm">
                  <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                  <span className="text-muted-foreground">Students</span>
                </div>
              </div>
            </div>
            <div className="h-48 flex items-end gap-2">
              {monthlyData.map((data, i) => {
                const height = (data.students / maxStudents) * 100
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                    <div className="w-full bg-blue-500/20 rounded-t-sm transition-all duration-500 hover:bg-blue-500/30" style={{ height: `${height}px` }}>
                      <div className="w-full bg-blue-500 rounded-t-sm transition-all duration-500" style={{ height: `${height * 0.8}px` }} />
                    </div>
                    <span className="text-xs text-muted-foreground">{data.month}</span>
                  </div>
                )
              })}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-4 text-sm">
              <span className="text-muted-foreground">Total Students</span>
              <span className="font-semibold">2,000</span>
            </div>
          </div>
        </div>

        {/* Course Performance */}
        <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Course Performance</h2>
              <p className="text-sm text-muted-foreground">Your top performing courses</p>
            </div>
            <Button variant="ghost" size="sm" className="text-primary">
              View all courses
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {coursePerformance.map((course, i) => (
              <div key={i} className="rounded-xl border border-border/60 bg-background/50 p-4 hover:border-primary/30 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold">{course.name}</h3>
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-medium">{course.rating}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Students</span>
                    <span className="font-medium">{course.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Revenue</span>
                    <span className="font-medium">{course.revenue}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Completion</span>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-1.5 rounded-full bg-primary/10">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${course.completion}%` }} />
                      </div>
                      <span className="font-medium">{course.completion}%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm pt-2 border-t border-border/40">
                    <span className="text-muted-foreground">Growth</span>
                    <span className={`font-medium ${getStatusColor(course.growth)}`}>
                      {course.growth}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity & Quick Stats */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Activity */}
          <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Recent Activity</h2>
                <p className="text-sm text-muted-foreground">Latest updates from your courses</p>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                View all
              </Button>
            </div>
            <div className="space-y-3">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/50 p-3">
                  <div className="rounded-full bg-primary/10 p-2">
                    {activity.type === 'enrollment' && <UserCheck className="h-4 w-4 text-primary" />}
                    {activity.type === 'review' && <Star className="h-4 w-4 text-yellow-500" />}
                    {activity.type === 'completion' && <Award className="h-4 w-4 text-green-500" />}
                    {activity.type === 'update' && <Sparkles className="h-4 w-4 text-purple-500" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.activity}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
            <div className="mb-4">
              <h2 className="text-lg font-semibold">Quick Stats</h2>
              <p className="text-sm text-muted-foreground">Your instructor performance</p>
            </div>
            <div className="grid gap-3">
              <div className="flex items-center justify-between rounded-xl border border-border/60 bg-background/50 p-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-blue-500/10 p-2">
                    <Clock className="h-4 w-4 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Total Teaching Hours</p>
                    <p className="text-xs text-muted-foreground">Hours spent teaching</p>
                  </div>
                </div>
                <span className="text-lg font-bold">247</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border/60 bg-background/50 p-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-green-500/10 p-2">
                    <Award className="h-4 w-4 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Certificates Issued</p>
                    <p className="text-xs text-muted-foreground">Students certified</p>
                  </div>
                </div>
                <span className="text-lg font-bold">89</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border/60 bg-background/50 p-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-purple-500/10 p-2">
                    <Target className="h-4 w-4 text-purple-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Completion Rate</p>
                    <p className="text-xs text-muted-foreground">Course completion average</p>
                  </div>
                </div>
                <span className="text-lg font-bold">72%</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border/60 bg-background/50 p-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-orange-500/10 p-2">
                    <Zap className="h-4 w-4 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Engagement Score</p>
                    <p className="text-xs text-muted-foreground">Student engagement</p>
                  </div>
                </div>
                <span className="text-lg font-bold">86%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}