'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Star, Users, Clock, BookOpen, Award, CheckCircle2 } from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'

export default function CourseDetailsPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <BrandLogo />
            <Link href="/courses" className="inline-flex items-center gap-2 text-sm hover:text-primary transition-colors">
              <ArrowLeft className="h-4 w-4" />
              Back to Courses
            </Link>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Hero */}
            <div>
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl mb-6" />
              <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-sm font-medium text-primary mb-4">
                Advanced Level
              </div>
              <h1 className="text-4xl font-bold mb-4">React Advanced Patterns</h1>
              <p className="text-lg text-muted-foreground mb-6">
                Master advanced React patterns, hooks, and optimization techniques used by top companies worldwide.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-border">
                <div>
                  <div className="flex items-center gap-2 text-primary mb-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold">4.9</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Rating</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 font-bold text-foreground mb-1">
                    <Users className="h-5 w-5" />
                    <span>2,543</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Enrolled</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 font-bold text-foreground mb-1">
                    <Clock className="h-5 w-5" />
                    <span>28h 45m</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 font-bold text-foreground mb-1">
                    <BookOpen className="h-5 w-5" />
                    <span>42</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Lessons</p>
                </div>
              </div>
            </div>

            {/* Instructor */}
            <div className="rounded-lg border border-border bg-card p-6">
              <h2 className="text-xl font-bold mb-4">Your Instructor</h2>
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-primary/20" />
                <div>
                  <h3 className="font-semibold text-lg">Sarah Chen</h3>
                  <p className="text-muted-foreground">Senior React Developer at Tech Company</p>
                  <p className="text-sm text-muted-foreground mt-1">8+ years of experience in full-stack development</p>
                </div>
              </div>
            </div>

            {/* What You&apos;ll Learn */}
            <div>
              <h2 className="text-xl font-bold mb-4">What You&apos;ll Learn</h2>
              <div className="grid gap-3">
                {[
                  'Advanced React Hooks patterns and custom hooks',
                  'Performance optimization techniques',
                  'State management best practices',
                  'Server-side rendering (SSR) and static generation',
                  'Testing React components effectively',
                  'Building scalable React applications',
                  'Advanced TypeScript patterns',
                  'Real-world project architecture',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum */}
            <div>
              <h2 className="text-xl font-bold mb-4">Curriculum</h2>
              <div className="space-y-3">
                {[
                  { section: 'Introduction to Advanced Patterns', lessons: 5 },
                  { section: 'Custom Hooks Deep Dive', lessons: 8 },
                  { section: 'Performance Optimization', lessons: 7 },
                  { section: 'State Management Solutions', lessons: 6 },
                  { section: 'Advanced Rendering Techniques', lessons: 8 },
                  { section: 'Testing & Quality Assurance', lessons: 5 },
                  { section: 'Real-World Project', lessons: 3 },
                ].map((item, i) => (
                  <div key={i} className="rounded-lg border border-border bg-card p-4 hover:bg-card/80 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{item.section}</span>
                      <span className="text-sm text-muted-foreground">{item.lessons} lessons</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-lg border border-border bg-card p-6 space-y-6">
              {/* Price */}
              <div>
                <div className="text-4xl font-bold text-primary">$79</div>
                <p className="text-sm text-muted-foreground mt-1">One-time payment</p>
              </div>

              {/* Enroll Button */}
              <Button className="w-full bg-primary hover:bg-primary/90 text-lg h-12">
                Enroll Now
              </Button>

              <Button variant="outline" className="w-full">
                Add to Wishlist
              </Button>

              {/* Course Highlights */}
              <div className="space-y-4 pt-4 border-t border-border">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Self-paced</p>
                    <p className="text-xs text-muted-foreground">Learn at your own speed</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Certificate</p>
                    <p className="text-xs text-muted-foreground">Upon completion</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Community</p>
                    <p className="text-xs text-muted-foreground">Q&A and forums</p>
                  </div>
                </div>
              </div>

              {/* Share */}
              <div className="pt-4 border-t border-border">
                <p className="text-sm font-medium mb-3">Share this course</p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">Twitter</Button>
                  <Button size="sm" variant="outline" className="flex-1">Facebook</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
