'use client'

import { useState } from 'react'
import Link from 'next/link'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import { ChevronDown, ChevronUp, MessageSquare, Download, Zap, BookOpen, CheckCircle2 } from 'lucide-react'

export default function LearningInterfacePage({ params }: { params: { id: string } }) {
  const [expandedLesson, setExpandedLesson] = useState(1)
  const [completedLessons, setCompletedLessons] = useState([1, 2])
  const [showNotes, setShowNotes] = useState(false)
  const [notes, setNotes] = useState('')

  const lessons = [
    { id: 1, title: 'Introduction to Advanced Patterns', duration: '12m', completed: true },
    { id: 2, title: 'Understanding React Hooks', duration: '18m', completed: true },
    { id: 3, title: 'Custom Hooks Deep Dive', duration: '22m', completed: false },
    { id: 4, title: 'Compound Components Pattern', duration: '15m', completed: false },
    { id: 5, title: 'Render Props Pattern', duration: '20m', completed: false },
  ]

  const toggleComplete = (lessonId: number) => {
    if (completedLessons.includes(lessonId)) {
      setCompletedLessons(completedLessons.filter(id => id !== lessonId))
    } else {
      setCompletedLessons([...completedLessons, lessonId])
    }
  }

  return (
    <DashboardLayout userRole="student" userName="Sarah">
      <div className="max-w-7xl grid gap-8 lg:grid-cols-4">
        {/* Video Player and Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Video Player */}
          <div className="rounded-lg border border-border bg-black/80 aspect-video flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-0 h-0 border-l-8 border-l-primary border-t-4 border-t-transparent border-b-4 border-b-transparent ml-1" />
              </div>
              <p className="text-white">Video Player - Custom Hooks Deep Dive</p>
            </div>
          </div>

          {/* Lesson Info */}
          <div>
            <h1 className="text-3xl font-bold mb-2">Custom Hooks Deep Dive</h1>
            <div className="flex items-center gap-4 text-muted-foreground mb-4">
              <span className="text-sm">By Sarah Chen</span>
              <span className="text-sm">22 minutes</span>
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-xs font-medium text-primary">Lesson 3 of 42</span>
            </div>
            <p className="text-foreground mb-6">
              Learn how to create custom React hooks to abstract complex stateful logic and make your components more reusable and maintainable. This lesson covers best practices, patterns, and real-world examples.
            </p>
          </div>

          {/* Tabs */}
          <div className="border-b border-border">
            <div className="flex gap-8">
              <button
                onClick={() => setShowNotes(false)}
                className={`pb-3 px-1 font-medium border-b-2 transition-colors ${
                  !showNotes
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <BookOpen className="h-4 w-4 inline mr-2" />
                Resources
              </button>
              <button
                onClick={() => setShowNotes(true)}
                className={`pb-3 px-1 font-medium border-b-2 transition-colors ${
                  showNotes
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                My Notes
              </button>
            </div>
          </div>

          {/* Resources */}
          {!showNotes && (
            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Download className="h-5 w-5 text-primary" />
                  Downloadable Resources
                </h3>
                <div className="space-y-2">
                  <a href="#" className="block p-3 rounded border border-border hover:bg-accent transition-colors text-sm">
                    📄 Lesson Slides.pdf
                  </a>
                  <a href="#" className="block p-3 rounded border border-border hover:bg-accent transition-colors text-sm">
                    💾 Code Examples.zip
                  </a>
                  <a href="#" className="block p-3 rounded border border-border hover:bg-accent transition-colors text-sm">
                    📋 Transcript.txt
                  </a>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Q&A from This Lesson
                </h3>
                <p className="text-sm text-muted-foreground mb-4">No questions yet. Be the first to ask!</p>
                <Button variant="outline" className="w-full">
                  Ask a Question
                </Button>
              </div>
            </div>
          )}

          {/* Notes */}
          {showNotes && (
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-semibold mb-4">My Notes</h3>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Take notes during the lesson..."
                className="w-full p-3 rounded border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary min-h-64 resize-none"
              />
              <div className="mt-4 flex gap-2">
                <Button className="bg-primary hover:bg-primary/90">Save Notes</Button>
                <Button variant="outline">Export as PDF</Button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Lesson Navigation */}
          <div className="sticky top-24 space-y-4">
            {/* Complete Button */}
            <Button
              onClick={() => toggleComplete(3)}
              className={`w-full ${
                completedLessons.includes(3)
                  ? 'bg-primary/20 text-primary hover:bg-primary/30'
                  : 'bg-primary hover:bg-primary/90'
              }`}
            >
              <CheckCircle2 className="h-5 w-5 mr-2" />
              {completedLessons.includes(3) ? 'Completed' : 'Mark as Complete'}
            </Button>

            {/* XP Reward */}
            <div className="rounded-lg border border-border bg-card p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Complete to earn</p>
              <div className="flex items-center justify-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                <span className="text-2xl font-bold text-primary">150 XP</span>
              </div>
            </div>

            {/* Lessons List */}
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold">Course Lessons (3/42)</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {lessons.map((lesson) => (
                  <div key={lesson.id}>
                    <button
                      onClick={() => setExpandedLesson(expandedLesson === lesson.id ? 0 : lesson.id)}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-accent/50 transition-colors border-b border-border/50 last:border-b-0"
                    >
                      <div className="flex items-center gap-3 flex-1 text-left">
                        <div className={`flex-shrink-0 ${completedLessons.includes(lesson.id) ? 'text-primary' : 'text-muted-foreground'}`}>
                          <CheckCircle2 className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium truncate ${lesson.id === 3 ? 'text-primary' : ''}`}>
                            {lesson.title}
                          </p>
                          <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                        </div>
                      </div>
                      {expandedLesson === lesson.id ? (
                        <ChevronUp className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      )}
                    </button>
                    {expandedLesson === lesson.id && (
                      <div className="px-4 py-3 bg-accent/20 border-b border-border/50 text-sm">
                        <p className="text-xs text-muted-foreground mb-2">Topics covered:</p>
                        <ul className="text-xs space-y-1 text-muted-foreground">
                          <li>• Hook fundamentals</li>
                          <li>• Creating reusable logic</li>
                          <li>• Rules of Hooks</li>
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">← Previous</Button>
              <Button className="flex-1">Next →</Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
