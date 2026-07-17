'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Plus, Search, Edit, Trash2, Eye, Filter, MoreVertical } from 'lucide-react'

export default function AdminCourses() {
  const courses = [
    { id: 1, title: 'React Advanced Patterns', instructor: 'Sarah Chen', students: 12450, status: 'Published', price: '$79', rating: 4.8 },
    { id: 2, title: 'Full-Stack Web Development', instructor: 'Mike Johnson', students: 8930, status: 'Published', price: '$99', rating: 4.7 },
    { id: 3, title: 'AI & Machine Learning Basics', instructor: 'Dr. Aisha Patel', students: 15670, status: 'Draft', price: '$89', rating: 4.9 },
    { id: 4, title: 'AWS Cloud Architecture', instructor: 'James Wilson', students: 6700, status: 'Published', price: '$99', rating: 4.6 },
    { id: 5, title: 'Mobile App Development', instructor: 'Emma Rodriguez', students: 5200, status: 'Review', price: '$79', rating: 4.5 },
  ]

  const getStatusColor = (status: string) => {
    if (status === 'Published') return 'bg-green-500/10 text-green-500'
    if (status === 'Draft') return 'bg-yellow-500/10 text-yellow-500'
    return 'bg-blue-500/10 text-blue-500'
  }

  return (
    <div className="mx-auto max-w-7xl flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Courses</h1>
          <p className="text-muted-foreground">Manage all courses on the platform</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Add New Course
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search courses..."
            className="w-full rounded-lg border border-border bg-background pl-10 pr-4 py-2 text-sm outline-none focus:border-primary"
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </Button>
      </div>

      {/* Courses Table */}
      <div className="rounded-2xl border border-border/70 bg-card/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Course</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Instructor</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Students</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Price</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Rating</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {courses.map((course) => (
                <tr key={course.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <span className="font-medium">{course.title}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{course.instructor}</td>
                  <td className="px-4 py-3 text-sm">{course.students.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusColor(course.status)}`}>
                      {course.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium">{course.price}</td>
                  <td className="px-4 py-3 text-sm">★ {course.rating}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="rounded-lg p-1.5 hover:bg-primary/10 transition-colors">
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      </button>
                      <button className="rounded-lg p-1.5 hover:bg-primary/10 transition-colors">
                        <Edit className="h-4 w-4 text-muted-foreground" />
                      </button>
                      <button className="rounded-lg p-1.5 hover:bg-red-500/10 transition-colors">
                        <Trash2 className="h-4 w-4 text-red-500" />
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