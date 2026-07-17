'use client'

import Link from 'next/link'
import Image from 'next/image'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import { 
  BookOpen, 
  Clock, 
  GraduationCap, 
  Play, 
  CheckCircle2, 
  Circle, 
  Trophy,
  TrendingUp,
  Star,
  ArrowRight,
  Target,
  Flame,
  BarChart3,
  Users,
  ChevronRight,
  Sparkles,
  Zap,
  Layers
} from 'lucide-react'
import { useAuth } from '@/app/providers'

export default function LearningPage() {
  const { user } = useAuth()

  // Mock data - replace with real data
  const enrolledCourses = [
    {
      id: 1,
      title: 'React Advanced Patterns',
      instructor: 'Sarah Chen',
      progress: 75,
      nextLesson: 'Building Custom Hooks',
      lastAccessed: '2 hours ago',
      image: '/courses/react-advanced.jpg',
      lessons: 24,
      completedLessons: 18,
      rating: 4.8,
      students: 12450
    },
    {
      id: 2,
      title: 'Full-Stack Web Development',
      instructor: 'Mike Johnson',
      progress: 45,
      nextLesson: 'Database Design',
      lastAccessed: '1 day ago',
      image: '/courses/fullstack.jpg',
      lessons: 32,
      completedLessons: 14,
      rating: 4.7,
      students: 8930
    },
    {
      id: 3,
      title: 'AI & Machine Learning Basics',
      instructor: 'Dr. Aisha Patel',
      progress: 20,
      nextLesson: 'Neural Networks',
      lastAccessed: '3 days ago',
      image: '/courses/ai-ml.jpg',
      lessons: 28,
      completedLessons: 5,
      rating: 4.9,
      students: 15670
    }
  ]

  const recommendedCourses = [
    {
      id: 4,
      title: 'AWS Cloud Architecture',
      instructor: 'James Wilson',
      image: '/courses/aws-cloud.jpg',
      rating: 4.6,
      students: 6700,
      level: 'Advanced'
    },
    {
      id: 5,
      title: 'Mobile App Development',
      instructor: 'Emma Rodriguez',
      image: '/courses/mobile-app.jpg',
      rating: 4.5,
      students: 5200,
      level: 'Intermediate'
    }
  ]

  const recentActivities = [
    { id: 1, activity: 'Completed quiz: React Hooks', time: '2 hours ago', type: 'quiz', score: '92%' },
    { id: 2, activity: 'Watched lecture: State Management', time: '5 hours ago', type: 'video', duration: '15 min' },
    { id: 3, activity: 'Submitted assignment: React Project', time: '1 day ago', type: 'assignment', status: 'Pending' },
  ]

  const stats = [
    { label: 'Courses Enrolled', value: '3', icon: BookOpen, color: 'blue' },
    { label: 'Learning Hours', value: '47', icon: Clock, color: 'green' },
    { label: 'Quizzes Completed', value: '12', icon: Trophy, color: 'yellow' },
    { label: 'Completion Rate', value: '68%', icon: TrendingUp, color: 'purple' },
  ]

  const getStatusIcon = (progress: number) => {
    if (progress === 100) return <CheckCircle2 className="h-5 w-5 text-emerald-500" />
    if (progress >= 50) return <Play className="h-5 w-5 text-blue-500" />
    return <Circle className="h-5 w-5 text-muted-foreground/40" />
  }

  const getProgressColor = (progress: number) => {
    if (progress === 100) return 'bg-emerald-500'
    if (progress >= 70) return 'bg-blue-500'
    if (progress >= 40) return 'bg-amber-500'
    return 'bg-rose-500'
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl flex flex-col gap-6 pb-10">
        {/* Welcome Header - Clean */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            My Learning
          </h1>
          <p className="text-muted-foreground">
            You have {enrolledCourses.length} courses in progress, continue learning.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            const colorClasses = {
              blue: 'bg-blue-500/10 text-blue-500',
              green: 'bg-emerald-500/10 text-emerald-500',
              yellow: 'bg-amber-500/10 text-amber-500',
              purple: 'bg-purple-500/10 text-purple-500'
            }
            return (
              <div key={i} className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm transition-all hover:shadow-md">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <div className={`rounded-xl ${colorClasses[stat.color as keyof typeof colorClasses]} p-2.5`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-3 text-3xl font-bold tracking-tight text-foreground">{stat.value}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-xs text-emerald-500">↑ 12%</span>
                  <span className="text-xs text-muted-foreground">vs last month</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* In Progress Courses */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight">In Progress</h2>
              <p className="text-sm text-muted-foreground">Continue where you left off</p>
            </div>
            <Link href="/courses" className="group flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              View all
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {enrolledCourses.map((course) => (
              <div key={course.id} className="group rounded-2xl border border-border/60 bg-card/80 overflow-hidden transition-all hover:shadow-lg hover:border-primary/30">
                {/* Course Image */}
                <div className="relative h-44 w-full overflow-hidden bg-primary/5">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {course.progress}% Complete
                    </span>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {course.completedLessons}/{course.lessons} Lessons
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="mb-3 flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {course.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{course.instructor}</p>
                    </div>
                    {getStatusIcon(course.progress)}
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-semibold">{course.progress}%</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full rounded-full bg-primary/10 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${getProgressColor(course.progress)}`}
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Next lesson</p>
                      <p className="text-sm font-medium line-clamp-1">{course.nextLesson}</p>
                    </div>
                    <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                      <Link href={`/courses/${course.id}/learn`}>
                        <Play className="mr-1 h-3 w-3" />
                        Resume
                      </Link>
                    </Button>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>Last accessed: {course.lastAccessed}</span>
                    <div className="flex items-center gap-2">
                      <span>★ {course.rating}</span>
                      <span>•</span>
                      <span>{course.students.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recommended & Activity */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recommended Courses */}
          <section className="lg:col-span-2 rounded-2xl border border-border/60 bg-card/80 p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold tracking-tight">Recommended for You</h2>
                <p className="text-sm text-muted-foreground">Based on your learning history</p>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                See all <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {recommendedCourses.map((course) => (
                <Link key={course.id} href={`/courses/${course.id}`}>
                  <div className="group rounded-xl border border-border/60 bg-background/70 p-4 transition-all hover:border-primary/30 hover:shadow-md">
                    <div className="relative h-32 w-full overflow-hidden rounded-lg bg-primary/5">
                      <Image
                        src={course.image}
                        alt={course.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute top-2 right-2 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                        {course.level}
                      </div>
                    </div>
                    <div className="mt-3">
                      <h3 className="font-semibold line-clamp-1 group-hover:text-primary transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{course.instructor}</p>
                      <div className="mt-2 flex items-center gap-3 text-sm text-muted-foreground">
                        <span>★ {course.rating}</span>
                        <span>•</span>
                        <span>{course.students.toLocaleString()} students</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Learning Insights */}
          <section className="rounded-2xl border border-border/60 bg-card/80 p-6">
            <div className="mb-4">
              <h2 className="text-lg font-bold tracking-tight">Learning Insights</h2>
              <p className="text-sm text-muted-foreground">Your progress at a glance</p>
            </div>
            <div className="space-y-3">
              <div className="rounded-xl bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 p-4 border border-emerald-500/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-emerald-500/20 p-2">
                      <Target className="h-5 w-5 text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Weekly Goal</p>
                      <p className="text-xs text-muted-foreground">5 hours of learning</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-emerald-500">3.5 hrs</span>
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-emerald-500/20">
                  <div className="h-full w-[70%] rounded-full bg-emerald-500"></div>
                </div>
              </div>

              <div className="rounded-xl bg-gradient-to-br from-amber-500/10 to-amber-500/5 p-4 border border-amber-500/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-amber-500/20 p-2">
                      <Flame className="h-5 w-5 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Learning Streak</p>
                      <p className="text-xs text-muted-foreground">Days learning</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-amber-500">7 days 🔥</span>
                </div>
              </div>

              <div className="rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5 p-4 border border-blue-500/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-blue-500/20 p-2">
                      <GraduationCap className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Certificates Earned</p>
                      <p className="text-xs text-muted-foreground">Completed courses</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-blue-500">2</span>
                </div>
              </div>

              <div className="rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5 p-4 border border-purple-500/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-purple-500/20 p-2">
                      <Users className="h-5 w-5 text-purple-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Study Group</p>
                      <p className="text-xs text-muted-foreground">Active members</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-purple-500">34</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Recent Activity */}
        <section className="rounded-2xl border border-border/60 bg-card/80 p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold tracking-tight">Recent Activity</h2>
              <p className="text-sm text-muted-foreground">Your latest learning actions</p>
            </div>
            <Button variant="ghost" size="sm" className="text-primary">
              View all
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="group rounded-xl border border-border/60 bg-background/70 p-4 transition-all hover:border-primary/30">
                <div className="flex items-start gap-3">
                  <div className={`rounded-full p-2 ${
                    activity.type === 'quiz' ? 'bg-amber-500/10 text-amber-500' :
                    activity.type === 'video' ? 'bg-blue-500/10 text-blue-500' :
                    'bg-emerald-500/10 text-emerald-500'
                  }`}>
                    {activity.type === 'quiz' && <Trophy className="h-4 w-4" />}
                    {activity.type === 'video' && <Play className="h-4 w-4" />}
                    {activity.type === 'assignment' && <CheckCircle2 className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-2">{activity.activity}</p>
                    <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{activity.time}</span>
                      {'score' in activity && (
                        <>
                          <span>•</span>
                          <span className="font-semibold text-emerald-500">{activity.score}</span>
                        </>
                      )}
                      {'duration' in activity && (
                        <>
                          <span>•</span>
                          <span className="font-medium">{activity.duration}</span>
                        </>
                      )}
                      {'status' in activity && (
                        <>
                          <span>•</span>
                          <span className="font-medium text-amber-500">{activity.status}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  )
}