'use client'

import Link from 'next/link'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import { Plus, Edit2, Trash2, Eye, Users, Star } from 'lucide-react'
import { useState } from 'react'

export default function InstructorCoursesPage() {
  const [courses] = useState([
    {
      id: 1,
      title: 'React Advanced Patterns',
      status: 'published',
      students: 2543,
      rating: 4.9,
      lessons: 42,
      revenue: '$18,290',
      lastUpdated: '2024-03-10'
    },
    {
      id: 2,
      title: 'AWS Cloud Architecture',
      status: 'published',
      students: 1542,
      rating: 4.8,
      lessons: 35,
      revenue: '$11,050',
      lastUpdated: '2024-03-08'
    },
    {
      id: 3,
      title: 'Advanced TypeScript',
      status: 'published',
      students: 892,
      rating: 4.7,
      lessons: 28,
      revenue: '$6,440',
      lastUpdated: '2024-03-05'
    },
    {
      id: 4,
      title: 'Machine Learning Basics',
      status: 'draft',
      students: 0,
      rating: 0,
      lessons: 15,
      revenue: '$0',
      lastUpdated: '2024-02-28'
    },
  ])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-500/10 text-green-700 border-green-200'
      case 'draft':
        return 'bg-yellow-500/10 text-yellow-700 border-yellow-200'
      case 'archived':
        return 'bg-gray-500/10 text-gray-700 border-gray-200'
      default:
        return ''
    }
  }

  return (
    <DashboardLayout userRole="instructor" userName="Sarah">
      <div className="max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Courses</h1>
            <p className="text-muted-foreground">Manage your published and draft courses</p>
          </div>
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/instructor/courses/new">
              <Plus className="h-4 w-4 mr-2" />
              Create New Course
            </Link>
          </Button>
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium">
            All
          </button>
          <button className="px-4 py-2 rounded-lg border border-border hover:bg-accent">
            Published
          </button>
          <button className="px-4 py-2 rounded-lg border border-border hover:bg-accent">
            Draft
          </button>
          <button className="px-4 py-2 rounded-lg border border-border hover:bg-accent">
            Archived
          </button>
        </div>

        {/* Courses Table */}
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-4 text-left text-sm font-semibold">Course</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Students</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Rating</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Revenue</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course, i) => (
                  <tr key={course.id} className={`border-b border-border last:border-b-0 ${i % 2 === 0 ? 'bg-background/50' : ''}`}>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium">{course.title}</p>
                        <p className="text-xs text-muted-foreground">{course.lessons} lessons</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span>{course.rating > 0 ? course.rating : '-'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-primary">{course.revenue}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border capitalize ${getStatusBadge(course.status)}`}>
                        {course.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-1 hover:bg-accent rounded transition-colors" title="View">
                          <Eye className="h-4 w-4 text-muted-foreground" />
                        </button>
                        <button className="p-1 hover:bg-accent rounded transition-colors" title="Edit">
                          <Edit2 className="h-4 w-4 text-muted-foreground" />
                        </button>
                        <button className="p-1 hover:bg-destructive/10 rounded transition-colors" title="Delete">
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground mb-1">Total Published</p>
            <p className="text-3xl font-bold">3</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground mb-1">Total Drafts</p>
            <p className="text-3xl font-bold">1</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground mb-1">Total Students</p>
            <p className="text-3xl font-bold">4,977</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
