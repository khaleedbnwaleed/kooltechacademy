'use client'

import { Search, MoreVertical } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function StudentsPage() {
  const students = [
    { id: 1, name: 'John Doe', email: 'john@example.com', courses: 3, joined: '2 months ago' },
    { id: 2, name: 'Alice Smith', email: 'alice@example.com', courses: 5, joined: '1 month ago' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', courses: 2, joined: '3 months ago' },
  ]

  return (
    <div className="mx-auto max-w-7xl flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Students</h1>
        <p className="text-muted-foreground">Manage all students</p>
      </div>

      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search students..."
          className="w-full rounded-lg border border-border bg-background pl-10 pr-4 py-2 text-sm outline-none focus:border-primary"
        />
      </div>

      <div className="rounded-2xl border border-border/70 bg-card/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Email</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Courses</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Joined</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">{student.name}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{student.email}</td>
                  <td className="px-4 py-3 text-sm">{student.courses}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{student.joined}</td>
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