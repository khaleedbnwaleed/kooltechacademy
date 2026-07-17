'use client'

import Link from 'next/link'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import { BarChart3, Users, BookOpen, DollarSign, TrendingUp, Plus, Sparkles, ArrowRight } from 'lucide-react'
import { useAuth } from '@/app/providers'

export default function InstructorDashboard() {
  const { user } = useAuth()
  const instructorName = user?.name || 'Instructor'

  const stats = [
    { icon: BookOpen, label: 'Total Courses', value: '8', color: 'text-primary' },
    { icon: Users, label: 'Total Students', value: '15,240', color: 'text-blue-500' },
    { icon: DollarSign, label: 'Total Revenue', value: '$48,520', color: 'text-green-500' },
    { icon: TrendingUp, label: 'Avg Rating', value: '4.8/5.0', color: 'text-yellow-500' },
  ]

  const recentCourses = [
    {
      id: 1,
      title: 'React Advanced Patterns',
      students: 2543,
      rating: 4.9,
      revenue: '$18,290',
      status: 'Published',
      image: 'bg-blue-500/10'
    },
    {
      id: 2,
      title: 'AWS Cloud Architecture',
      students: 1542,
      rating: 4.8,
      revenue: '$11,050',
      status: 'Published',
      image: 'bg-orange-500/10'
    },
    {
      id: 3,
      title: 'Advanced TypeScript',
      students: 892,
      rating: 4.7,
      revenue: '$6,440',
      status: 'Published',
      image: 'bg-purple-500/10'
    },
  ]

  const studentReviews = [
    { name: 'Alex Kumar', course: 'React Advanced Patterns', rating: 5, comment: 'Excellent course! Very comprehensive.' },
    { name: 'Emma Wilson', course: 'AWS Cloud Architecture', rating: 5, comment: 'Great explanations and real-world examples.' },
    { name: 'Marcus Brown', course: 'React Advanced Patterns', rating: 4, comment: 'Good content, could use more projects.' },
  ]

  return (
    <DashboardLayout>
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="overflow-hidden rounded-[28px] border border-border/60 bg-gradient-to-br from-primary/12 via-background to-background p-8 shadow-[0_30px_80px_-30px_rgba(11,154,69,0.24)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-3 py-1 text-sm font-medium text-primary shadow-sm">
                <Sparkles className="h-4 w-4" />
                Instructor insight hub
              </div>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Welcome back, {instructorName}</h1>
                <p className="mt-2 text-base text-muted-foreground">Create impact, nurture your students, and keep your teaching business growing.</p>
              </div>
            </div>
            <Button asChild className="w-fit bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/instructor/courses/new">
                <Plus className="h-4 w-4 mr-2" />
                Create new course
              </Link>
            </Button>
          </div>
        </section>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <div key={i} className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <div className="rounded-full bg-primary/10 p-2">
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </div>
                <p className="text-3xl font-semibold tracking-tight">{stat.value}</p>
              </div>
            )
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-[24px] border border-border/70 bg-card/80 p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Your courses</h2>
                <p className="text-sm text-muted-foreground">Publish, refine, and grow your teaching library.</p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="/instructor/courses">View all</Link>
              </Button>
            </div>
            <div className="space-y-4">
              {recentCourses.map((course) => (
                <div key={course.id} className="rounded-2xl border border-border/60 bg-background/70 p-6 transition-shadow hover:shadow-sm">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="flex items-start gap-4">
                      <div className={`h-16 w-16 rounded-2xl ${course.image}`} />
                      <div>
                        <h3 className="text-lg font-semibold">{course.title}</h3>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                          <span>{course.students.toLocaleString()} students</span>
                          <span>★ {course.rating}</span>
                          <span className="rounded-full bg-green-500/10 px-2 py-1 text-xs font-semibold text-green-700">
                            {course.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-left md:text-right">
                      <p className="text-lg font-semibold text-primary">{course.revenue}</p>
                      <Button asChild size="sm" variant="outline" className="mt-3">
                        <Link href={`/instructor/courses/${course.id}`}>Edit</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[24px] border border-border/70 bg-card/80 p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Recent reviews</h2>
                <p className="text-sm text-muted-foreground">What learners are saying right now.</p>
              </div>
            </div>
            <div className="space-y-4">
              {studentReviews.map((review, i) => (
                <div key={i} className="rounded-2xl border border-border/60 bg-background/70 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="font-medium">{review.name}</p>
                    <span className="text-sm font-semibold text-yellow-500">★ {review.rating}</span>
                  </div>
                  <p className="mb-2 text-sm text-muted-foreground">{review.course}</p>
                  <p className="text-sm">{review.comment}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="rounded-[24px] border border-border/70 bg-card/80 p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Quick actions</h2>
              <p className="text-sm text-muted-foreground">Move between your everyday teaching tasks effortlessly.</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            <Button asChild variant="outline" className="h-24 flex-col gap-2">
              <Link href="/instructor/courses/new">
                <Plus className="h-5 w-5" />
                Create course
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-24 flex-col gap-2">
              <Link href="/instructor/students">
                <Users className="h-5 w-5" />
                View students
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-24 flex-col gap-2">
              <Link href="/instructor/analytics">
                <BarChart3 className="h-5 w-5" />
                Analytics
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-24 flex-col gap-2">
              <Link href="/instructor/earnings">
                <DollarSign className="h-5 w-5" />
                Earnings
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </DashboardLayout>
  )
}
