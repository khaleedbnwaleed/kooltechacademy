'use client'

import { useState } from 'react'
import Link from 'next/link'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import {
  Users,
  Search,
  Mail,
  MoreVertical,
  Eye,
  Star,
  Clock,
  Award,
  BookOpen,
  CheckCircle,
  XCircle,
  Download,
  UserCheck,
  BarChart3
} from 'lucide-react'

export default function InstructorStudentsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  const students = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      enrolledDate: '2024-01-15',
      progress: 78,
      courses: 3,
      completed: 2,
      rating: 4.8,
      status: 'Active',
      lastActive: '2 hours ago',
      avatar: 'JD'
    },
    {
      id: 2,
      name: 'Sarah Smith',
      email: 'sarah@example.com',
      enrolledDate: '2024-01-14',
      progress: 45,
      courses: 2,
      completed: 1,
      rating: 4.5,
      status: 'Active',
      lastActive: '1 day ago',
      avatar: 'SS'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@example.com',
      enrolledDate: '2024-01-13',
      progress: 92,
      courses: 4,
      completed: 3,
      rating: 4.9,
      status: 'Active',
      lastActive: '5 hours ago',
      avatar: 'MJ'
    },
    {
      id: 4,
      name: 'Emily Davis',
      email: 'emily@example.com',
      enrolledDate: '2024-01-12',
      progress: 23,
      courses: 1,
      completed: 0,
      rating: 3.8,
      status: 'Inactive',
      lastActive: '3 days ago',
      avatar: 'ED'
    },
    {
      id: 5,
      name: 'Chris Wilson',
      email: 'chris@example.com',
      enrolledDate: '2024-01-11',
      progress: 67,
      courses: 2,
      completed: 1,
      rating: 4.2,
      status: 'Active',
      lastActive: '1 hour ago',
      avatar: 'CW'
    }
  ]

  const stats = [
    { label: 'Total Students', value: '342', icon: Users, change: '+12%' },
    { label: 'Active Students', value: '287', icon: UserCheck, change: '+8%' },
    { label: 'Completed Courses', value: '156', icon: Award, change: '+18%' },
    { label: 'Avg. Progress', value: '68%', icon: BarChart3, change: '+5%' },
  ]

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          student.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'All' || student.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    if (status === 'Active') return 'bg-green-500/10 text-green-500'
    if (status === 'Completed') return 'bg-blue-500/10 text-blue-500'
    return 'bg-gray-500/10 text-gray-500'
  }

  const getStatusIcon = (status: string) => {
    if (status === 'Active') return <CheckCircle className="h-3 w-3" />
    if (status === 'Completed') return <Award className="h-3 w-3" />
    return <XCircle className="h-3 w-3" />
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-blue-500/10 p-2.5">
                <Users className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Students</h1>
                <p className="text-muted-foreground">Manage your enrolled students</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Mail className="mr-2 h-4 w-4" />
              Message All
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
                  <span className="text-green-500">{stat.change}</span>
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
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-border bg-background pl-10 pr-4 py-2 text-sm outline-none focus:border-primary"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant={filterStatus === 'All' ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setFilterStatus('All')}
            >
              All
            </Button>
            <Button 
              variant={filterStatus === 'Active' ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setFilterStatus('Active')}
            >
              Active
            </Button>
            <Button 
              variant={filterStatus === 'Completed' ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setFilterStatus('Completed')}
            >
              Completed
            </Button>
            <Button 
              variant={filterStatus === 'Inactive' ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setFilterStatus('Inactive')}
            >
              Inactive
            </Button>
          </div>
        </div>

        {/* Students Table */}
        <div className="rounded-2xl border border-border/70 bg-card/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Student</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Progress</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Courses</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Rating</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Last Active</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                          {student.avatar}
                        </div>
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium bg-green-500/10 text-green-500">
                        {getStatusIcon(student.status)}
                        {student.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 rounded-full bg-primary/10">
                          <div 
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${student.progress}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{student.progress}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-sm">
                          {student.completed}/{student.courses}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium">{student.rating}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" />
                        {student.lastActive}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link href={`/instructor/students/${student.id}`}>
                          <button className="rounded-lg p-1.5 hover:bg-primary/10 transition-colors">
                            <Eye className="h-4 w-4 text-muted-foreground" />
                          </button>
                        </Link>
                        <button className="rounded-lg p-1.5 hover:bg-primary/10 transition-colors">
                          <Mail className="h-4 w-4 text-muted-foreground" />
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
              Showing <span className="font-medium">1</span> to <span className="font-medium">{filteredStudents.length}</span> of{' '}
              <span className="font-medium">{students.length}</span> students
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
    </DashboardLayout>
  )
}