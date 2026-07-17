'use client'

import { useState } from 'react'
import {
  Users,
  TrendingUp,
  Calendar,
  ArrowUp,
  ArrowDown,
  Download,
  Filter,
  BarChart3,
  PieChart,
  UserPlus,
  UserCheck,
  Clock,
  Award,
  ChevronDown,
  BookOpen,
  GraduationCap,
  Activity
} from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function EnrollmentsPage() {
  const [timeRange, setTimeRange] = useState('This Month')

  const stats = [
    {
      label: 'Total Enrollments',
      value: '45,890',
      change: '+15%',
      positive: true,
      icon: Users,
      color: 'bg-blue-500/10 text-blue-500'
    },
    {
      label: 'Monthly Enrollments',
      value: '3,210',
      change: '+8%',
      positive: true,
      icon: UserPlus,
      color: 'bg-green-500/10 text-green-500'
    },
    {
      label: 'Completion Rate',
      value: '68%',
      change: '+5%',
      positive: true,
      icon: Award,
      color: 'bg-purple-500/10 text-purple-500'
    },
    {
      label: 'Active Students',
      value: '8,430',
      change: '+12%',
      positive: true,
      icon: UserCheck,
      color: 'bg-orange-500/10 text-orange-500'
    },
  ]

  const enrollmentData = [
    { month: 'Jan', students: 2800, completion: 65 },
    { month: 'Feb', students: 3200, completion: 68 },
    { month: 'Mar', students: 2500, completion: 62 },
    { month: 'Apr', students: 3800, completion: 70 },
    { month: 'May', students: 3500, completion: 67 },
    { month: 'Jun', students: 4200, completion: 72 },
    { month: 'Jul', students: 4500, completion: 75 },
    { month: 'Aug', students: 4900, completion: 78 },
    { month: 'Sep', students: 4300, completion: 74 },
    { month: 'Oct', students: 5000, completion: 76 },
    { month: 'Nov', students: 5400, completion: 80 },
    { month: 'Dec', students: 5800, completion: 82 },
  ]

  const topCourses = [
    { 
      name: 'React Advanced Patterns', 
      students: 12450, 
      completion: 78,
      growth: '+12%',
      revenue: '$2,450'
    },
    { 
      name: 'AI & Machine Learning Basics', 
      students: 15670, 
      completion: 72,
      growth: '+18%',
      revenue: '$2,100'
    },
    { 
      name: 'Full-Stack Web Development', 
      students: 8930, 
      completion: 65,
      growth: '+8%',
      revenue: '$1,890'
    },
    { 
      name: 'AWS Cloud Architecture', 
      students: 6700, 
      completion: 58,
      growth: '+5%',
      revenue: '$1,560'
    },
    { 
      name: 'Mobile App Development', 
      students: 5200, 
      completion: 62,
      growth: '+3%',
      revenue: '$1,200'
    },
  ]

  const recentEnrollments = [
    { id: 1, student: 'John Doe', course: 'React Advanced Patterns', date: '2 hours ago', status: 'Active' },
    { id: 2, student: 'Sarah Smith', course: 'Full-Stack Web Development', date: '5 hours ago', status: 'Active' },
    { id: 3, student: 'Mike Johnson', course: 'AI & Machine Learning Basics', date: '1 day ago', status: 'Completed' },
    { id: 4, student: 'Emily Davis', course: 'AWS Cloud Architecture', date: '2 days ago', status: 'In Progress' },
    { id: 5, student: 'Chris Wilson', course: 'Mobile App Development', date: '3 days ago', status: 'Active' },
  ]

  const maxStudents = Math.max(...enrollmentData.map(d => d.students))

  const getStatusColor = (status: string) => {
    if (status === 'Active') return 'bg-green-500/10 text-green-500'
    if (status === 'Completed') return 'bg-blue-500/10 text-blue-500'
    if (status === 'In Progress') return 'bg-yellow-500/10 text-yellow-500'
    return 'bg-gray-500/10 text-gray-500'
  }

  return (
    <div className="mx-auto max-w-7xl flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-blue-500/10 p-2.5">
              <GraduationCap className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Enrollments</h1>
              <p className="text-muted-foreground">Track course enrollments and student progress</p>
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

      {/* Enrollment Chart */}
      <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Enrollment Trends</h2>
            <p className="text-sm text-muted-foreground">Monthly student enrollments and completion rates</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-primary"></div>
              <span className="text-muted-foreground">Students</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-blue-500"></div>
              <span className="text-muted-foreground">Completion %</span>
            </div>
          </div>
        </div>
        
        {/* Chart Bars */}
        <div className="h-64 flex items-end gap-2 pt-4">
          {enrollmentData.map((data, i) => {
            const height = (data.students / maxStudents) * 100
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                <div className="relative w-full flex flex-col items-center">
                  <div 
                    className="w-full bg-primary/20 rounded-t-sm transition-all duration-500 hover:bg-primary/30"
                    style={{ height: `${height}px` }}
                  >
                    <div 
                      className="w-full bg-primary rounded-t-sm transition-all duration-500"
                      style={{ height: `${height * 0.7}px` }}
                    />
                  </div>
                  <div 
                    className="absolute -top-6 opacity-0 group-hover:opacity-100 transition-opacity bg-background border border-border rounded px-2 py-1 text-xs whitespace-nowrap"
                  >
                    {data.students} students • {data.completion}%
                  </div>
                </div>
                <div className="w-1 h-8 rounded-full bg-blue-500/50">
                  <div 
                    className="w-1 rounded-full bg-blue-500 transition-all duration-500"
                    style={{ height: `${data.completion}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{data.month}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Courses */}
        <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Top Courses</h2>
              <p className="text-sm text-muted-foreground">Most enrolled courses</p>
            </div>
            <Button variant="ghost" size="sm" className="text-primary">
              View all
            </Button>
          </div>
          <div className="space-y-3">
            {topCourses.map((course, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-border/40 hover:border-primary/20 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-medium">{course.name}</p>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>{course.students.toLocaleString()} students</span>
                      <span className="text-green-500">{course.growth}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 rounded-full bg-primary/10">
                      <div 
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${course.completion}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{course.completion}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Enrollments */}
        <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Recent Enrollments</h2>
              <p className="text-sm text-muted-foreground">Latest student enrollments</p>
            </div>
            <Button variant="ghost" size="sm" className="text-primary">
              View all
            </Button>
          </div>
          <div className="space-y-3">
            {recentEnrollments.map((enrollment) => (
              <div key={enrollment.id} className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-border/40 hover:border-primary/20 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-blue-500/10 p-2">
                    <UserPlus className="h-4 w-4 text-blue-500" />
                  </div>
                  <div>
                    <p className="font-medium">{enrollment.student}</p>
                    <p className="text-sm text-muted-foreground">{enrollment.course}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(enrollment.status)}`}>
                    {enrollment.status}
                  </span>
                  <p className="text-xs text-muted-foreground mt-0.5">{enrollment.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-border/70 bg-card/80 p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <div className="rounded-full bg-yellow-500/10 p-2">
              <Clock className="h-5 w-5 text-yellow-500" />
            </div>
          </div>
          <p className="text-2xl font-bold">45 min</p>
          <p className="text-sm text-muted-foreground">Avg. Study Time</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/80 p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <div className="rounded-full bg-blue-500/10 p-2">
              <BookOpen className="h-5 w-5 text-blue-500" />
            </div>
          </div>
          <p className="text-2xl font-bold">12</p>
          <p className="text-sm text-muted-foreground">Avg. Courses/Student</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/80 p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <div className="rounded-full bg-purple-500/10 p-2">
              <Activity className="h-5 w-5 text-purple-500" />
            </div>
          </div>
          <p className="text-2xl font-bold">87%</p>
          <p className="text-sm text-muted-foreground">Engagement Rate</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/80 p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <div className="rounded-full bg-green-500/10 p-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
            </div>
          </div>
          <p className="text-2xl font-bold">+23%</p>
          <p className="text-sm text-muted-foreground">Growth Rate</p>
        </div>
      </div>
    </div>
  )
}