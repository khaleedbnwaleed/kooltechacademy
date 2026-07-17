'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import {
  DollarSign,
  TrendingUp,
  Wallet,
  CreditCard,
  Calendar,
  Download,
  Filter,
  ChevronDown,
  ArrowUp,
  ArrowDown,
  Clock,
  CheckCircle,
  XCircle,
  Banknote,
  BookOpen,
  FileText,
  Printer,
  Mail,
  BarChart3
} from 'lucide-react'

export default function InstructorEarningsPage() {
  const [timeRange, setTimeRange] = useState('This Month')

  const stats = [
    { label: 'Total Earnings', value: ',847', change: '+23%', positive: true, icon: DollarSign },
    { label: 'This Month', value: ',210', change: '+15%', positive: true, icon: Wallet },
    { label: 'Pending Payouts', value: ',890', change: '-5%', positive: false, icon: Clock },
    { label: 'Courses Sold', value: '342', change: '+12%', positive: true, icon: BookOpen },
  ]

  const transactions = [
    { id: 'TR-001', student: 'John Doe', course: 'React Advanced Patterns', amount: '', status: 'Completed', date: '2024-01-15' },
    { id: 'TR-002', student: 'Sarah Smith', course: 'Full-Stack Web Development', amount: '', status: 'Completed', date: '2024-01-14' },
    { id: 'TR-003', student: 'Mike Johnson', course: 'AI & Machine Learning Basics', amount: '', status: 'Pending', date: '2024-01-13' },
    { id: 'TR-004', student: 'Emily Davis', course: 'AWS Cloud Architecture', amount: '', status: 'Completed', date: '2024-01-12' },
    { id: 'TR-005', student: 'Chris Wilson', course: 'Mobile App Development', amount: '', status: 'Refunded', date: '2024-01-11' },
  ]

  const getStatusColor = (status: string) => {
    if (status === 'Completed') return 'bg-green-500/10 text-green-500'
    if (status === 'Pending') return 'bg-yellow-500/10 text-yellow-500'
    if (status === 'Refunded') return 'bg-red-500/10 text-red-500'
    return 'bg-gray-500/10 text-gray-500'
  }

  const getStatusIcon = (status: string) => {
    if (status === 'Completed') return <CheckCircle className="h-3 w-3" />
    if (status === 'Pending') return <Clock className="h-3 w-3" />
    if (status === 'Refunded') return <XCircle className="h-3 w-3" />
    return <Clock className="h-3 w-3" />
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-green-500/10 p-2.5">
                <Wallet className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Earnings</h1>
                <p className="text-muted-foreground">Track your revenue and payouts</p>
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
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Banknote className="mr-2 h-4 w-4" />
              Request Payout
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
                  <div className="rounded-full bg-primary/10 p-2">
                    <Icon className="h-5 w-5 text-primary" />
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

        {/* Transactions Table */}
        <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Recent Transactions</h2>
              <p className="text-sm text-muted-foreground">Your latest course sales</p>
            </div>
            <Button variant="ghost" size="sm" className="text-primary">
              View all
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Transaction</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Student</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Course</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-primary">{transaction.id}</td>
                    <td className="px-4 py-3 text-sm">{transaction.student}</td>
                    <td className="px-4 py-3 text-sm">{transaction.course}</td>
                    <td className="px-4 py-3 text-sm font-semibold">{transaction.amount}</td>
                    <td className="px-4 py-3">
                      <span className={'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ' + getStatusColor(transaction.status)}>
                        {getStatusIcon(transaction.status)}
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{transaction.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
