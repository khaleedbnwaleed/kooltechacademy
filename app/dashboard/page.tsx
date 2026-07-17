'use client'

import Link from 'next/link'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import { BookOpen, Target, Trophy, Zap, ArrowRight, Sparkles, Clock3, Award } from 'lucide-react'
import { useAuth } from '@/app/providers'

export default function StudentDashboard() {
  const { user } = useAuth()
  const studentName = user?.name || 'Student'
  const totalXP = 2450
  const level = 8
  const currentStreak = 12

  const enrolledCourses = [
    { id: 1, title: 'React Advanced Patterns', progress: 65, lessons: '26/42', nextLesson: 'Advanced Hooks Pattern', instructor: 'Sarah Chen' },
    { id: 2, title: 'Full-Stack Web Development', progress: 42, lessons: '12/28', nextLesson: 'Database Design', instructor: 'Mike Johnson' },
    { id: 3, title: 'AWS Cloud Architecture', progress: 28, lessons: '8/35', nextLesson: 'EC2 Instances', instructor: 'James Wilson' },
  ]

  const recentActivity = [
    { date: 'Today', activity: 'Completed lesson: Advanced Hooks Pattern', course: 'React Advanced Patterns', xp: 150 },
    { date: 'Yesterday', activity: 'Passed quiz: State Management', course: 'React Advanced Patterns', xp: 100 },
    { date: '3 days ago', activity: 'Completed assignment: Todo App', course: 'Full-Stack Web Development', xp: 200 },
  ]

  const leaderboard = [
    { rank: 1, name: 'Alex Kumar', xp: 8750, badge: '⭐' },
    { rank: 2, name: 'Jordan Lee', xp: 7620, badge: '⭐' },
    { rank: 3, name: 'Sarah (You)', xp: 2450, badge: '🔥' },
    { rank: 4, name: 'Emma Wilson', xp: 1890, badge: '' },
    { rank: 5, name: 'Marcus Brown', xp: 1234, badge: '' },
  ]

  const recommendations = [
    { id: 4, title: 'Python for Data Science', category: 'Data Science', level: 'Intermediate', price: 79 },
    { id: 5, title: 'Mobile App Development', category: 'Mobile', level: 'Intermediate', price: 79 },
    { id: 6, title: 'DevOps & Docker', category: 'DevOps', level: 'Advanced', price: 89 },
  ]

  return (
    <DashboardLayout>
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="overflow-hidden rounded-[28px] border border-border/60 bg-gradient-to-br from-primary/12 via-background to-background p-8 shadow-[0_30px_80px_-30px_rgba(11,154,69,0.24)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-3 py-1 text-sm font-medium text-primary shadow-sm">
                <Sparkles className="h-4 w-4" />
                Learning progress snapshot
              </div>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Welcome back, {studentName}</h1>
                <p className="mt-2 text-base text-muted-foreground">You are building momentum. Keep going and turn this momentum into mastery.</p>
              </div>
            </div>
            <Button asChild className="w-fit bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/dashboard/learning">Continue learning</Link>
            </Button>
          </div>
        </section>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Total XP</p>
              <div className="rounded-full bg-primary/10 p-2">
                <Zap className="h-5 w-5 text-primary" />
              </div>
            </div>
            <p className="text-3xl font-semibold tracking-tight">{totalXP.toLocaleString()}</p>
            <p className="mt-2 text-sm font-medium text-green-600">+150 today</p>
          </div>

          <div className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Level</p>
              <div className="rounded-full bg-primary/10 p-2">
                <Trophy className="h-5 w-5 text-primary" />
              </div>
            </div>
            <p className="text-3xl font-semibold tracking-tight">{level}</p>
            <p className="mt-2 text-sm font-medium text-muted-foreground">1250/2000 XP to level 9</p>
          </div>

          <div className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Learning streak</p>
              <div className="rounded-full bg-primary/10 p-2">
                <Target className="h-5 w-5 text-primary" />
              </div>
            </div>
            <p className="text-3xl font-semibold tracking-tight">{currentStreak} days</p>
            <p className="mt-2 text-sm font-medium text-muted-foreground">Keep it up! 🔥</p>
          </div>

          <div className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Courses</p>
              <div className="rounded-full bg-primary/10 p-2">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
            </div>
            <p className="text-3xl font-semibold tracking-tight">3/5</p>
            <p className="mt-2 text-sm font-medium text-muted-foreground">In progress</p>
          </div>
        </div>

        <section className="rounded-[24px] border border-border/70 bg-card/80 p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Continue learning</h2>
              <p className="text-sm text-muted-foreground">Pick up where you left off to stay on track.</p>
            </div>
            <Link href="/dashboard/learning" className="flex items-center gap-1 text-sm font-medium text-primary">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {enrolledCourses.map((course) => (
              <div key={course.id} className="rounded-2xl border border-border/60 bg-background/70 p-6 transition-shadow hover:shadow-sm">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">{course.title}</h3>
                    <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                  </div>
                  <span className="rounded-full bg-primary/10 px-2.5 py-1 text-sm font-semibold text-primary">{course.progress}%</span>
                </div>
                <div className="mb-3 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full bg-primary" style={{ width: `${course.progress}%` }} />
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Lesson {course.lessons}</p>
                  <Button asChild size="sm">
                    <Link href={`/courses/${course.id}/learn`}>Resume lesson</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-[24px] border border-border/70 bg-card/80 p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Recent activity</h2>
                <p className="text-sm text-muted-foreground">Your latest achievements and actions.</p>
              </div>
            </div>
            <div className="space-y-3">
              {recentActivity.map((item, i) => (
                <div key={i} className="rounded-2xl border border-border/60 bg-background/70 p-4">
                  <div className="mb-1 flex items-start justify-between gap-3">
                    <p className="text-sm font-medium">{item.activity}</p>
                    <span className="text-sm font-semibold text-primary">+{item.xp} XP</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.course}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{item.date}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[24px] border border-border/70 bg-card/80 p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">Top learners</h2>
            </div>
            <div className="space-y-3">
              {leaderboard.map((item) => (
                <div key={item.rank} className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/70 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">#{item.rank}</div>
                    <p className="font-medium">{item.name}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.badge && <span>{item.badge}</span>}
                    <span className="font-semibold text-primary">{item.xp.toLocaleString()} XP</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="rounded-[24px] border border-border/70 bg-card/80 p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Recommended for you</h2>
              <p className="text-sm text-muted-foreground">Curated to match your next milestone.</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {recommendations.map((course) => (
              <Link key={course.id} href={`/courses/${course.id}`}>
                <div className="flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border/60 bg-background/70 transition-all hover:border-primary hover:shadow-md">
                  <div className="h-28 bg-gradient-to-br from-primary/12 to-secondary/12" />
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-semibold leading-tight">{course.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{course.category}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">{course.level}</span>
                      <span className="font-semibold text-primary">${course.price}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  )
}
