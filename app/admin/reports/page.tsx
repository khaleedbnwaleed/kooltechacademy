'use client'

import { useState } from 'react'
import {
  FileText,
  Download,
  Calendar,
  Filter,
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  Award,
  Clock,
  BarChart3,
  PieChart,
  ChevronDown,
  Eye,
  Mail,
  CheckCircle,
  AlertCircle,
  ArrowUp,
  ArrowDown,
  Plus,
  Search,
  Printer
} from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ReportsPage() {
  const [timeRange, setTimeRange] = useState('Last 30 Days')
  const [searchTerm, setSearchTerm] = useState('')

  const reports = [
    {
      id: 1,
      name: 'User Growth Report',
      description: 'Monthly user acquisition and retention metrics',
      type: 'Users',
      format: 'PDF',
      size: '2.4 MB',
      lastGenerated: '2024-01-15',
      downloads: 45,
      status: 'Ready',
      icon: Users,
      color: 'bg-blue-500/10 text-blue-500'
    },
    {
      id: 2,
      name: 'Revenue Summary',
      description: 'Detailed revenue breakdown by course and period',
      type: 'Revenue',
      format: 'Excel',
      size: '1.8 MB',
      lastGenerated: '2024-01-14',
      downloads: 32,
      status: 'Ready',
      icon: DollarSign,
      color: 'bg-green-500/10 text-green-500'
    },
    {
      id: 3,
      name: 'Course Performance',
      description: 'Course completion rates and student engagement',
      type: 'Courses',
      format: 'PDF',
      size: '3.1 MB',
      lastGenerated: '2024-01-13',
      downloads: 28,
      status: 'Processing',
      icon: BookOpen,
      color: 'bg-purple-500/10 text-purple-500'
    },
    {
      id: 4,
      name: 'Enrollment Analytics',
      description: 'Student enrollment trends and demographics',
      type: 'Enrollments',
      format: 'Excel',
      size: '4.2 MB',
      lastGenerated: '2024-01-12',
      downloads: 19,
      status: 'Ready',
      icon: TrendingUp,
      color: 'bg-orange-500/10 text-orange-500'
    },
    {
      id: 5,
      name: 'Instructor Performance',
      description: 'Instructor ratings, course reviews, and earnings',
      type: 'Instructors',
      format: 'PDF',
      size: '2.9 MB',
      lastGenerated: '2024-01-11',
      downloads: 15,
      status: 'Failed',
      icon: Award,
      color: 'bg-red-500/10 text-red-500'
    },
    {
      id: 6,
      name: 'Student Retention Report',
      description: 'Retention rates and churn analysis',
      type: 'Users',
      format: 'Excel',
      size: '3.8 MB',
      lastGenerated: '2024-01-10',
      downloads: 22,
      status: 'Ready',
      icon: Users,
      color: 'bg-indigo-500/10 text-indigo-500'
    },
  ]

  const quickStats = [
    { label: 'Total Reports', value: '156', change: '+12%', icon: FileText },
    { label: 'Downloads', value: '843', change: '+18%', icon: Download },
    { label: 'Last Generated', value: '2 hours ago', change: 'Today', icon: Clock },
    { label: 'Report Types', value: '8', change: '+2', icon: BarChart3 },
  ]

  const reportTypes = [
    { name: 'User Reports', count: 12, icon: Users },
    { name: 'Revenue Reports', count: 8, icon: DollarSign },
    { name: 'Course Reports', count: 15, icon: BookOpen },
    { name: 'Analytics Reports', count: 6, icon: TrendingUp },
  ]

  const getStatusColor = (status: string) => {
    if (status === 'Ready') return 'bg-green-500/10 text-green-500'
    if (status === 'Processing') return 'bg-yellow-500/10 text-yellow-500'
    return 'bg-red-500/10 text-red-500'
  }

  const getStatusIcon = (status: string) => {
    if (status === 'Ready') return <CheckCircle className="h-3 w-3" />
    if (status === 'Processing') return <Clock className="h-3 w-3" />
    return <AlertCircle className="h-3 w-3" />
  }

  const getFormatIcon = (format: string) => {
    if (format === 'PDF') return <FileText className="h-4 w-4 text-red-500" />
    if (format === 'Excel') return <FileText className="h-4 w-4 text-green-500" />
    return <FileText className="h-4 w-4 text-blue-500" />
  }

  const filteredReports = reports.filter(report =>
    report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="mx-auto max-w-7xl flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-blue-500/10 p-2.5">
              <FileText className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
              <p className="text-muted-foreground">Generate and download detailed platform reports</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="mr-2 h-4 w-4" />
            {timeRange}
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickStats.map((stat, i) => {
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

      {/* Report Types */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {reportTypes.map((type, i) => {
          const Icon = type.icon
          return (
            <div key={i} className="rounded-2xl border border-border/70 bg-card/80 p-4 text-center hover:border-primary/20 transition-colors cursor-pointer">
              <div className="flex items-center justify-center mb-2">
                <div className="rounded-full bg-primary/10 p-3">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
              </div>
              <p className="font-medium">{type.name}</p>
              <p className="text-sm text-muted-foreground">{type.count} reports</p>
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
            placeholder="Search reports..."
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
            <FileText className="mr-2 h-4 w-4" />
            All Types
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredReports.map((report) => {
          const Icon = report.icon
          return (
            <div key={report.id} className="group rounded-2xl border border-border/70 bg-card/80 p-6 hover:shadow-lg transition-all hover:border-primary/30">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`rounded-xl ${report.color} p-2.5`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{report.name}</h3>
                    <p className="text-sm text-muted-foreground">{report.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(report.status)}`}>
                    {getStatusIcon(report.status)}
                    {report.status}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-sm text-muted-foreground">{report.description}</p>

              <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-4">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    {getFormatIcon(report.format)}
                    {report.format}
                  </span>
                  <span>•</span>
                  <span>{report.size}</span>
                  <span>•</span>
                  <span>{report.downloads} downloads</span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Last generated: {report.lastGenerated}</span>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Download className="h-4 w-4 text-primary" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border/60 bg-background/50 p-4 text-center hover:border-primary/30 transition-colors cursor-pointer">
            <div className="rounded-full bg-blue-500/10 p-3 inline-flex mb-2">
              <Users className="h-5 w-5 text-blue-500" />
            </div>
            <p className="font-medium text-sm">User Report</p>
            <p className="text-xs text-muted-foreground">Generate user analytics</p>
          </div>
          <div className="rounded-xl border border-border/60 bg-background/50 p-4 text-center hover:border-primary/30 transition-colors cursor-pointer">
            <div className="rounded-full bg-green-500/10 p-3 inline-flex mb-2">
              <DollarSign className="h-5 w-5 text-green-500" />
            </div>
            <p className="font-medium text-sm">Revenue Report</p>
            <p className="text-xs text-muted-foreground">Generate financial summary</p>
          </div>
          <div className="rounded-xl border border-border/60 bg-background/50 p-4 text-center hover:border-primary/30 transition-colors cursor-pointer">
            <div className="rounded-full bg-purple-500/10 p-3 inline-flex mb-2">
              <BookOpen className="h-5 w-5 text-purple-500" />
            </div>
            <p className="font-medium text-sm">Course Report</p>
            <p className="text-xs text-muted-foreground">Generate course analytics</p>
          </div>
          <div className="rounded-xl border border-border/60 bg-background/50 p-4 text-center hover:border-primary/30 transition-colors cursor-pointer">
            <div className="rounded-full bg-orange-500/10 p-3 inline-flex mb-2">
              <TrendingUp className="h-5 w-5 text-orange-500" />
            </div>
            <p className="font-medium text-sm">Analytics Report</p>
            <p className="text-xs text-muted-foreground">Generate full analytics</p>
          </div>
        </div>
      </div>
    </div>
  )
}