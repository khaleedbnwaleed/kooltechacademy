'use client'

import { Search, Filter, UserPlus, MoreVertical, Mail, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AdminUsers() {
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Student', status: 'Active', joined: '2 months ago', courses: 3 },
    { id: 2, name: 'Sarah Smith', email: 'sarah@example.com', role: 'Instructor', status: 'Active', joined: '1 month ago', courses: 5 },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'Student', status: 'Inactive', joined: '3 months ago', courses: 1 },
    { id: 4, name: 'Emily Davis', email: 'emily@example.com', role: 'Admin', status: 'Active', joined: '1 week ago', courses: 0 },
    { id: 5, name: 'Chris Wilson', email: 'chris@example.com', role: 'Instructor', status: 'Active', joined: '2 weeks ago', courses: 2 },
  ]

  const getRoleColor = (role: string) => {
    if (role === 'Admin') return 'bg-purple-500/10 text-purple-500'
    if (role === 'Instructor') return 'bg-blue-500/10 text-blue-500'
    return 'bg-green-500/10 text-green-500'
  }

  const getStatusColor = (status: string) => {
    if (status === 'Active') return 'bg-green-500/10 text-green-500'
    return 'bg-gray-500/10 text-gray-500'
  }

  return (
    <div className="mx-auto max-w-7xl flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Users</h1>
          <p className="text-muted-foreground">Manage all users on the platform</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <UserPlus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search users..."
            className="w-full rounded-lg border border-border bg-background pl-10 pr-4 py-2 text-sm outline-none focus:border-primary"
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </Button>
      </div>

      {/* Users Table */}
      <div className="rounded-2xl border border-border/70 bg-card/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">User</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Role</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Courses</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Joined</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusColor(user.status)}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm">{user.courses}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{user.joined}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="rounded-lg p-1.5 hover:bg-primary/10 transition-colors">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                      </button>
                      <button className="rounded-lg p-1.5 hover:bg-primary/10 transition-colors">
                        <Shield className="h-4 w-4 text-muted-foreground" />
                      </button>
                    </div>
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