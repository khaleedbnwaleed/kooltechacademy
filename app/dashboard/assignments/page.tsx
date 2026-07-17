'use client'

import Link from 'next/link'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, AlertCircle, CheckCircle2, Zap } from 'lucide-react'

export default function AssignmentsPage() {
  const assignments = [
    {
      id: 1,
      title: 'Build a Custom Hook Library',
      course: 'React Advanced Patterns',
      dueDate: '2024-03-25',
      status: 'pending',
      xp: 250,
      description: 'Create a library of 5 custom React hooks with full documentation',
      submissionType: 'File Upload',
    },
    {
      id: 2,
      title: 'EC2 Instance Configuration',
      course: 'AWS Cloud Architecture',
      dueDate: '2024-03-22',
      status: 'submitted',
      xp: 200,
      description: 'Configure and deploy a web application on EC2',
      submissionType: 'Project Link',
      submissionDate: '2024-03-20',
      grade: 'A+',
    },
    {
      id: 3,
      title: 'Database Design Project',
      course: 'Full-Stack Web Development',
      dueDate: '2024-03-30',
      status: 'pending',
      xp: 300,
      description: 'Design and implement a normalized database schema',
      submissionType: 'File Upload',
    },
    {
      id: 4,
      title: 'Todo App with State Management',
      course: 'React Advanced Patterns',
      dueDate: '2024-03-15',
      status: 'graded',
      xp: 250,
      description: 'Build a todo app using Redux and React hooks',
      submissionType: 'GitHub Link',
      submissionDate: '2024-03-12',
      grade: 'A',
    },
  ]

  const pendingCount = assignments.filter(a => a.status === 'pending').length
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/10 text-yellow-700 border-yellow-200'
      case 'submitted': return 'bg-blue-500/10 text-blue-700 border-blue-200'
      case 'graded': return 'bg-green-500/10 text-green-700 border-green-200'
      default: return 'bg-gray-500/10 text-gray-700 border-gray-200'
    }
  }

  return (
    <DashboardLayout userRole="student" userName="Sarah">
      <div className="max-w-5xl space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">My Assignments</h1>
          <p className="text-muted-foreground">Track and submit your coursework</p>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-1">Pending</p>
            <p className="text-2xl font-bold text-yellow-600">{pendingCount}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-1">Submitted</p>
            <p className="text-2xl font-bold text-blue-600">
              {assignments.filter(a => a.status === 'submitted').length}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-1">Graded</p>
            <p className="text-2xl font-bold text-green-600">
              {assignments.filter(a => a.status === 'graded').length}
            </p>
          </div>
        </div>

        {/* Assignments List */}
        <div className="space-y-4">
          {assignments.map((assignment) => (
            <div key={assignment.id} className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h3 className="text-lg font-semibold mb-1">{assignment.title}</h3>
                  <p className="text-sm text-muted-foreground">{assignment.course}</p>
                </div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border capitalize ${getStatusColor(assignment.status)}`}>
                  {assignment.status}
                </span>
              </div>

              <p className="text-sm text-foreground mb-4">{assignment.description}</p>

              {/* Assignment Meta */}
              <div className="grid gap-4 md:grid-cols-3 mb-4 pb-4 border-b border-border/50">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>Type: {assignment.submissionType}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Zap className="h-4 w-4 text-primary" />
                  <span className="font-semibold text-primary">{assignment.xp} XP</span>
                </div>
              </div>

              {/* Submission Info */}
              {assignment.status === 'submitted' && (
                <div className="mb-4 p-3 rounded bg-blue-500/10 border border-blue-200">
                  <p className="text-sm text-blue-700">
                    ✓ Submitted on {new Date(assignment.submissionDate!).toLocaleDateString()}
                  </p>
                </div>
              )}

              {assignment.status === 'graded' && (
                <div className="mb-4 p-3 rounded bg-green-500/10 border border-green-200">
                  <p className="text-sm text-green-700">
                    ✓ Graded: <span className="font-bold">{assignment.grade}</span> on {new Date(assignment.submissionDate!).toLocaleDateString()}
                  </p>
                </div>
              )}

              {assignment.status === 'pending' && (
                <div className="mb-4 p-3 rounded bg-yellow-500/10 border border-yellow-200">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-yellow-700" />
                    <p className="text-sm text-yellow-700">Not submitted yet</p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 flex-wrap">
                {assignment.status === 'pending' && (
                  <>
                    <Button className="bg-primary hover:bg-primary/90">Submit Assignment</Button>
                    <Button variant="outline">View Instructions</Button>
                  </>
                )}
                {assignment.status === 'submitted' && (
                  <>
                    <Button variant="outline">Update Submission</Button>
                    <Button variant="outline">View Instructions</Button>
                  </>
                )}
                {assignment.status === 'graded' && (
                  <>
                    <Button variant="outline">View Feedback</Button>
                    <Button variant="outline">View Instructions</Button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
