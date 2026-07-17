'use client'

import { Search, CheckCircle, XCircle, Clock } from 'lucide-react'

export default function RefundsPage() {
  const refunds = [
    { id: 'RF-001', user: 'John Doe', amount: '$79', status: 'Completed', date: '2024-01-15' },
    { id: 'RF-002', user: 'Sarah Smith', amount: '$99', status: 'Pending', date: '2024-01-14' },
    { id: 'RF-003', user: 'Mike Johnson', amount: '$89', status: 'Completed', date: '2024-01-13' },
  ]

  const getStatusColor = (status: string) => {
    if (status === 'Completed') return 'bg-green-500/10 text-green-500'
    if (status === 'Pending') return 'bg-yellow-500/10 text-yellow-500'
    return 'bg-red-500/10 text-red-500'
  }

  return (
    <div className="mx-auto max-w-7xl flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Refunds</h1>
        <p className="text-muted-foreground">Manage refund requests</p>
      </div>

      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search refunds..."
          className="w-full rounded-lg border border-border bg-background pl-10 pr-4 py-2 text-sm outline-none focus:border-primary"
        />
      </div>

      <div className="rounded-2xl border border-border/70 bg-card/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">User</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Amount</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {refunds.map((refund) => (
                <tr key={refund.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium">{refund.id}</td>
                  <td className="px-4 py-3 text-sm">{refund.user}</td>
                  <td className="px-4 py-3 text-sm font-medium">{refund.amount}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusColor(refund.status)}`}>
                      {refund.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{refund.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}