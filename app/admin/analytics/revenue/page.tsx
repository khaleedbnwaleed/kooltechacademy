'use client'

import { useState } from 'react'
import { 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  ArrowUp, 
  ArrowDown,
  Download,
  Filter,
  BarChart3,
  PieChart,
  LineChart,
  Wallet,
  CreditCard,
  Banknote,
  ShoppingCart,
  Users,
  Award,
  ChevronDown
} from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function RevenuePage() {
  const [timeRange, setTimeRange] = useState('This Month')

  const stats = [
    { 
      label: 'Total Revenue', 
      value: '$12,847', 
      change: '+23%', 
      positive: true,
      icon: DollarSign,
      color: 'bg-green-500/10 text-green-500'
    },
    { 
      label: 'Monthly Revenue', 
      value: '$3,210', 
      change: '+15%', 
      positive: true,
      icon: TrendingUp,
      color: 'bg-blue-500/10 text-blue-500'
    },
    { 
      label: 'Average Transaction', 
      value: '$82', 
      change: '+5%', 
      positive: true,
      icon: CreditCard,
      color: 'bg-purple-500/10 text-purple-500'
    },
    { 
      label: 'Total Transactions', 
      value: '156', 
      change: '+18%', 
      positive: true,
      icon: ShoppingCart,
      color: 'bg-orange-500/10 text-orange-500'
    },
  ]

  const revenueData = [
    { month: 'Jan', revenue: 2400, sales: 28 },
    { month: 'Feb', revenue: 2800, sales: 32 },
    { month: 'Mar', revenue: 2100, sales: 25 },
    { month: 'Apr', revenue: 3200, sales: 38 },
    { month: 'May', revenue: 2900, sales: 35 },
    { month: 'Jun', revenue: 3500, sales: 42 },
    { month: 'Jul', revenue: 3800, sales: 45 },
    { month: 'Aug', revenue: 4100, sales: 50 },
    { month: 'Sep', revenue: 3700, sales: 44 },
    { month: 'Oct', revenue: 4200, sales: 52 },
    { month: 'Nov', revenue: 4600, sales: 56 },
    { month: 'Dec', revenue: 5100, sales: 62 },
  ]

  const topCourses = [
    { name: 'React Advanced Patterns', revenue: '$2,450', students: 12450, growth: '+12%' },
    { name: 'AI & Machine Learning Basics', revenue: '$2,100', students: 15670, growth: '+18%' },
    { name: 'Full-Stack Web Development', revenue: '$1,890', students: 8930, growth: '+8%' },
    { name: 'AWS Cloud Architecture', revenue: '$1,560', students: 6700, growth: '+5%' },
    { name: 'Mobile App Development', revenue: '$1,200', students: 5200, growth: '+3%' },
  ]

  const recentTransactions = [
    { id: 'TR-001', user: 'John Doe', course: 'React Advanced', amount: '$79', date: '2 hours ago' },
    { id: 'TR-002', user: 'Sarah Smith', course: 'Full-Stack Web', amount: '$99', date: '5 hours ago' },
    { id: 'TR-003', user: 'Mike Johnson', course: 'AI & ML Basics', amount: '$89', date: '1 day ago' },
    { id: 'TR-004', user: 'Emily Davis', course: 'AWS Cloud', amount: '$99', date: '2 days ago' },
    { id: 'TR-005', user: 'Chris Wilson', course: 'Mobile App Dev', amount: '$79', date: '3 days ago' },
  ]

  const maxRevenue = Math.max(...revenueData.map(d => d.revenue))

  return (
    <div className="mx-auto max-w-7xl flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-green-500/10 p-2.5">
              <BarChart3 className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Revenue Analytics</h1>
              <p className="text-muted-foreground">Track revenue and earnings performance</p>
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

      {/* Revenue Chart */}
      <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Revenue Overview</h2>
            <p className="text-sm text-muted-foreground">Monthly revenue and sales trends</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-primary"></div>
              <span className="text-muted-foreground">Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-blue-500"></div>
              <span className="text-muted-foreground">Sales</span>
            </div>
          </div>
        </div>
        
        {/* Chart Bars */}
        <div className="h-64 flex items-end gap-2 pt-4">
          {revenueData.map((data, i) => {
            const height = (data.revenue / maxRevenue) * 100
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
                    className="absolute -top-6 opacity-0 group-hover:opacity-100 transition-opacity bg-background border border-border rounded px-2 py-1 text-xs"
                  >
                    ${data.revenue}
                  </div>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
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
              <h2 className="text-lg font-semibold">Top Courses by Revenue</h2>
              <p className="text-sm text-muted-foreground">Highest earning courses</p>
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
                  <p className="font-semibold">{course.revenue}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Recent Transactions</h2>
              <p className="text-sm text-muted-foreground">Latest payments received</p>
            </div>
            <Button variant="ghost" size="sm" className="text-primary">
              View all
            </Button>
          </div>
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-border/40 hover:border-primary/20 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-green-500/10 p-2">
                    <Wallet className="h-4 w-4 text-green-500" />
                  </div>
                  <div>
                    <p className="font-medium">{transaction.user}</p>
                    <p className="text-sm text-muted-foreground">{transaction.course}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{transaction.amount}</p>
                  <p className="text-xs text-muted-foreground">{transaction.date}</p>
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
              <Award className="h-5 w-5 text-yellow-500" />
            </div>
          </div>
          <p className="text-2xl font-bold">$82</p>
          <p className="text-sm text-muted-foreground">Avg Transaction</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/80 p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <div className="rounded-full bg-blue-500/10 p-2">
              <Users className="h-5 w-5 text-blue-500" />
            </div>
          </div>
          <p className="text-2xl font-bold">1,245</p>
          <p className="text-sm text-muted-foreground">Active Students</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/80 p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <div className="rounded-full bg-purple-500/10 p-2">
              <Banknote className="h-5 w-5 text-purple-500" />
            </div>
          </div>
          <p className="text-2xl font-bold">$8,400</p>
          <p className="text-sm text-muted-foreground">This Month</p>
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