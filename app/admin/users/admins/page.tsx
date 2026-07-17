'use client'

import { useState } from 'react'
import { Search, MoreVertical, Shield, UserPlus, Mail, Trash2, Edit, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AdminsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const admins = [
    { 
      id: 1, 
      name: 'Super Admin', 
      email: 'admin@kooltech.com', 
      role: 'Super Admin', 
      status: 'Active',
      lastActive: '2 minutes ago',
      joined: 'Jan 15, 2024'
    },
    { 
      id: 2, 
      name: 'Sarah Johnson', 
      email: 'sarah.admin@kooltech.com', 
      role: 'Admin', 
      status: 'Active',
      lastActive: '1 hour ago',
      joined: 'Feb 1, 2024'
    },
    { 
      id: 3, 
      name: 'Mike Chen', 
      email: 'mike.admin@example.com', 
      role: 'Admin', 
      status: 'Inactive',
      lastActive: '3 days ago',
      joined: 'Mar 10, 2024'
    },
    { 
      id: 4, 
      name: 'Emily Davis', 
      email: 'emily@example.com', 
      role: 'Support Admin', 
      status: 'Active',
      lastActive: '5 minutes ago',
      joined: 'Apr 5, 2024'
    },
  ]

  const filteredAdmins = admins.filter(admin =>
    admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admin.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    if (status === 'Active') return 'bg-green-500/10 text-green-500'
    return 'bg-gray-500/10 text-gray-500'
  }

  const getRoleColor = (role: string) => {
    if (role === 'Super Admin') return 'bg-purple-500/10 text-purple-500'
    if (role === 'Admin') return 'bg-blue-500/10 text-blue-500'
    return 'bg-orange-500/10 text-orange-500'
  }

  return (
    <div className="mx-auto max-w-7xl flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-purple-500/10 p-2.5">
              <Shield className="h-6 w-6 text-purple-500" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Admins</h1>
              <p className="text-muted-foreground">Manage administrator accounts and permissions</p>
            </div>
          </div>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <UserPlus className="mr-2 h-4 w-4" />
          Add Admin
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-border/70 bg-card/80 p-4">
          <p className="text-sm text-muted-foreground">Total Admins</p>
          <p className="text-2xl font-bold">4</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/80 p-4">
          <p className="text-sm text-muted-foreground">Active</p>
          <p className="text-2xl font-bold text-green-500">3</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/80 p-4">
          <p className="text-sm text-muted-foreground">Super Admins</p>
          <p className="text-2xl font-bold text-purple-500">1</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/80 p-4">
          <p className="text-sm text-muted-foreground">Last 30 Days</p>
          <p className="text-2xl font-bold text-blue-500">+2</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search admins..."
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
            <Mail className="mr-2 h-4 w-4" />
            Invite
          </Button>
        </div>
      </div>

      {/* Admins Table */}
      <div className="rounded-2xl border border-border/70 bg-card/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Admin</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Role</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Last Active</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Joined</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredAdmins.map((admin) => (
                <tr key={admin.id} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                        {admin.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium">{admin.name}</p>
                        <p className="text-sm text-muted-foreground">{admin.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${getRoleColor(admin.role)}`}>
                      <Shield className="h-3 w-3" />
                      {admin.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusColor(admin.status)}`}>
                      {admin.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{admin.lastActive}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{admin.joined}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="rounded-lg p-1.5 hover:bg-primary/10 transition-colors">
                        <Edit className="h-4 w-4 text-muted-foreground" />
                      </button>
                      <button className="rounded-lg p-1.5 hover:bg-red-500/10 transition-colors">
                        <Trash2 className="h-4 w-4 text-red-500" />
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
            Showing <span className="font-medium">1</span> to <span className="font-medium">{filteredAdmins.length}</span> of{' '}
            <span className="font-medium">{admins.length}</span> admins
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