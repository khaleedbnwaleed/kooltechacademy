'use client'

import { useState } from 'react'
import { 
  Search, 
  MoreVertical, 
  DollarSign, 
  CheckCircle, 
  Clock, 
  XCircle,
  Filter,
  Download,
  Eye,
  TrendingUp,
  Calendar,
  Users,
  Wallet,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function PayoutsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const payouts = [
    { 
      id: 'PO-001', 
      instructor: 'Sarah Chen', 
      email: 'sarah@example.com',
      amount: 2450, 
      currency: 'USD',
      status: 'Completed', 
      date: '2024-01-15',
      course: 'React Advanced Patterns',
      students: 12450,
      method: 'Bank Transfer'
    },
    { 
      id: 'PO-002', 
      instructor: 'Mike Johnson', 
      email: 'mike@example.com',
      amount: 1890, 
      currency: 'USD',
      status: 'Pending', 
      date: '2024-01-14',
      course: 'Full-Stack Web Development',
      students: 8930,
      method: 'PayPal'
    },
    { 
      id: 'PO-003', 
      instructor: 'Dr. Aisha Patel', 
      email: 'aisha@example.com',
      amount: 3200, 
      currency: 'USD',
      status: 'Completed', 
      date: '2024-01-13',
      course: 'AI & Machine Learning Basics',
      students: 15670,
      method: 'Bank Transfer'
    },
    { 
      id: 'PO-004', 
      instructor: 'James Wilson', 
      email: 'james@example.com',
      amount: 1560, 
      currency: 'USD',
      status: 'Failed', 
      date: '2024-01-12',
      course: 'AWS Cloud Architecture',
      students: 6700,
      method: 'PayPal'
    },
    { 
      id: 'PO-005', 
      instructor: 'Emma Rodriguez', 
      email: 'emma@example.com',
      amount: 2100, 
      currency: 'USD',
      status: 'Pending', 
      date: '2024-01-11',
      course: 'Mobile App Development',
      students: 5200,
      method: 'Bank Transfer'
    },
  ]

  const stats = [
    { label: 'Total Payouts', value: '$11,200', icon: DollarSign, change: '+12%', positive: true },
    { label: 'Pending Payouts', value: '$3,990', icon: Clock, change: '-5%', positive: false },
    { label: 'Completed', value: '$7,210', icon: CheckCircle, change: '+18%', positive: true },
    { label: 'Instructors', value: '5', icon: Users, change: '+2', positive: true },
  ]

  const filteredPayouts = payouts.filter(payout =>
    payout.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payout.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payout.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    if (status === 'Completed') return 'bg-green-500/10 text-green-500'
    if (status === 'Pending') return 'bg-yellow-500/10 text-yellow-500'
    return 'bg-red-500/10 text-red-500'
  }

  const getStatusIcon = (status: string) => {
    if (status === 'Completed') return <CheckCircle className="h-3 w-3" />
    if (status === 'Pending') return <Clock className="h-3 w-3" />
    return <XCircle className="h-3 w-3" />
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  return (
    <div className="mx-auto max-w-7xl flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-green-500/10 p-2.5">
              <Wallet className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Payouts</h1>
              <p className="text-muted-foreground">Manage instructor payouts and commissions</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <DollarSign className="mr-2 h-4 w-4" />
            Process Payouts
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
                  <ArrowUpRight className="h-4 w-4 text-green-500" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 text-red-500" />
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

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search payouts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-border bg-background pl-10 pr-4 py-2 text-sm outline-none focus:border-primary"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Calendar className="mr-2 h-4 w-4" />
            Date Range
          </Button>
        </div>
      </div>

      {/* Payouts Table */}
      <div className="rounded-2xl border border-border/70 bg-card/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Payout ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Instructor</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Course</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Amount</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Method</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredPayouts.map((payout) => (
                <tr key={payout.id} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-4 py-3">
                    <span className="text-sm font-medium text-primary">{payout.id}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium">{payout.instructor}</p>
                      <p className="text-sm text-muted-foreground">{payout.email}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm">{payout.course}</p>
                    <p className="text-xs text-muted-foreground">{payout.students.toLocaleString()} students</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-semibold">{formatCurrency(payout.amount)}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-muted-foreground">{payout.method}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${getStatusColor(payout.status)}`}>
                      {getStatusIcon(payout.status)}
                      {payout.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-muted-foreground">{payout.date}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="rounded-lg p-1.5 hover:bg-primary/10 transition-colors">
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      </button>
                      <button className="rounded-lg p-1.5 hover:bg-primary/10 transition-colors">
                        <MoreVertical className="h-4 w-4 text-muted-foreground" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="border-t border-border px-4 py-3 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-medium">1</span> to <span className="font-medium">{filteredPayouts.length}</span> of{' '}
            <span className="font-medium">{payouts.length}</span> payouts
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm" className="bg-primary/10 border-primary/20">
              1
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}