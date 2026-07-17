'use client'

import { Search, Download, Filter, MoreVertical, CheckCircle, XCircle, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AdminPayments() {
  const payments = [
    { id: 'TR-001', user: 'John Doe', course: 'React Advanced', amount: '$79', status: 'Completed', date: '2024-01-15' },
    { id: 'TR-002', user: 'Sarah Smith', course: 'Full-Stack Web', amount: '$99', status: 'Pending', date: '2024-01-14' },
    { id: 'TR-003', user: 'Mike Johnson', course: 'AI & ML Basics', amount: '$89', status: 'Completed', date: '2024-01-13' },
    { id: 'TR-004', user: 'Emily Davis', course: 'AWS Cloud', amount: '$99', status: 'Failed', date: '2024-01-12' },
    { id: 'TR-005', user: 'Chris Wilson', course: 'Mobile App Dev', amount: '$79', status: 'Completed', date: '2024-01-11' },
  ]

  const getStatusColor = (status: string) => {
    if (status === 'Completed') return 'bg-green-500/10 text-green-500'
    if (status === 'Pending') return 'bg-yellow-500/10 text-yellow-500'
    return 'bg-red-500/10 text-red-500'
  }

  const getStatusIcon = (status: string) => {
    if (status === 'Completed') return <CheckCircle className="h-4 w-4" />
    if (status === 'Pending') return <Clock className="h-4 w-4" />
    return <XCircle className="h-4 w-4" />
  }

  return (
    <div className="mx-auto max-w-7xl flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payments</h1>
          <p className="text-muted-foreground">Manage all transactions</p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-border/70 bg-card/80 p-4">
          <p className="text-sm text-muted-foreground">Total Revenue</p>
          <p className="text-2xl font-bold">$12,847</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/80 p-4">
          <p className="text-sm text-muted-foreground">Transactions</p>
          <p className="text-2xl font-bold">156</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/80 p-4">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold text-yellow-500">8</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/80 p-4">
          <p className="text-sm text-muted-foreground">Failed</p>
          <p className="text-2xl font-bold text-red-500">3</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search transactions..."
          className="w-full rounded-lg border border-border bg-background pl-10 pr-4 py-2 text-sm outline-none focus:border-primary"
        />
      </div>

      {/* Payments Table */}
      <div className="rounded-2xl border border-border/70 bg-card/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Transaction ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">User</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Course</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Amount</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {payments.map((payment) => (
                <tr key={payment.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium">{payment.id}</td>
                  <td className="px-4 py-3 text-sm">{payment.user}</td>
                  <td className="px-4 py-3 text-sm">{payment.course}</td>
                  <td className="px-4 py-3 text-sm font-medium">{payment.amount}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${getStatusColor(payment.status)}`}>
                      {getStatusIcon(payment.status)}
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{payment.date}</td>
                  <td className="px-4 py-3 text-right">
                    <button className="rounded-lg p-1.5 hover:bg-primary/10 transition-colors">
                      <MoreVertical className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}