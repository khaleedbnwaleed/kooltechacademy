'use client'

import { ArrowRight, BookOpen, Code2, TrendingUp, Users, Zap } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BrandLogo } from '@/components/BrandLogo'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <BrandLogo />
            <div className="hidden items-center gap-8 md:flex">
              <Link href="#courses" className="text-sm font-medium text-foreground hover:text-primary transition-colors relative group">
                Courses
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
              <Link href="#features" className="text-sm font-medium text-foreground hover:text-primary transition-colors relative group">
                Features
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
              <Link href="/login" className="text-sm font-medium text-foreground hover:text-primary transition-colors relative group">
                Sign In
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
            </div>
            <Button asChild className="ml-4 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg">
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
                Master Advanced <span className="text-primary">Tech Skills</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-xl">
                Learn from industry experts through interactive courses, real-world projects, and AI-powered personalized learning paths.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <Link href="/register">Start Learning Free</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="#courses">Explore Courses</Link>
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <Image
                src="/1.jfif"
                alt="Tech Learning Hero"
                width={500}
                height={500}
                className="w-full rounded-2xl shadow-lg"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary/5 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { label: '50K+ Students', value: '50,000' },
              { label: '200+ Courses', value: '200+' },
              { label: '98% Satisfaction', value: '98%' },
              { label: '24/7 Support', value: 'Always On' }
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl">Why Choose Kool Tech Academy?</h2>
            <p className="mt-4 text-lg text-muted-foreground">Everything you need to accelerate your tech career</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Code2, title: 'Hands-On Projects', desc: 'Build real-world applications and develop practical skills' },
              { icon: Users, title: 'Expert Instructors', desc: 'Learn from industry professionals with years of experience' },
              { icon: Zap, title: 'AI Learning Path', desc: 'Personalized curriculum adapted to your learning pace' },
              { icon: BookOpen, title: 'Rich Content', desc: 'Video lectures, interactive quizzes, and code challenges' },
              { icon: TrendingUp, title: 'Career Support', desc: 'Resume reviews, interview prep, and job connections' },
              { icon: Users, title: 'Community', desc: 'Connect with peers, collaborate, and grow together' }
            ].map((feature, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-6 hover:shadow-lg transition-shadow">
                <feature.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* Popular Courses Section */}
<section id="courses" className="bg-card/50 px-4 py-20 sm:px-6 lg:px-8">
  <div className="mx-auto max-w-7xl">
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold sm:text-4xl">Popular Courses</h2>
      <p className="mt-4 text-lg text-muted-foreground">Start your journey with our most popular courses</p>
    </div>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[
        { 
          title: 'React Advanced Patterns', 
          instructor: 'Sarah Chen', 
          level: 'Advanced', 
          price: '$79',
          image: '/courses/react-advanced.jpg',
          slug: 'react-advanced-patterns'
        },
        { 
          title: 'Full-Stack Web Development', 
          instructor: 'Mike Johnson', 
          level: 'Intermediate', 
          price: '$99',
          image: '/courses/fullstack.jpg',
          slug: 'full-stack-web-development'
        },
        { 
          title: 'AI & Machine Learning Basics', 
          instructor: 'Dr. Aisha Patel', 
          level: 'Beginner', 
          price: '$89',
          image: '/courses/ai-ml.jpg',
          slug: 'ai-machine-learning-basics'
        },
        { 
          title: 'AWS Cloud Architecture', 
          instructor: 'James Wilson', 
          level: 'Advanced', 
          price: '$99',
          image: '/courses/aws-cloud.jpg',
          slug: 'aws-cloud-architecture'
        },
        { 
          title: 'Mobile App Development', 
          instructor: 'Emma Rodriguez', 
          level: 'Intermediate', 
          price: '$79',
          image: '/courses/mobile-app.jpg',
          slug: 'mobile-app-development'
        },
        { 
          title: 'DevOps & Docker', 
          instructor: 'Alex Kumar', 
          level: 'Advanced', 
          price: '$89',
          image: '/courses/devops-docker.jpg',
          slug: 'devops-docker'
        }
      ].map((course, i) => (
        <div key={i} className="rounded-xl border border-border bg-background p-6 hover:border-primary transition-colors">
          {/* Course Image */}
          <div className="mb-3 h-32 rounded-lg bg-primary/10 overflow-hidden relative">
            <Image
              src={course.image}
              alt={course.title}
              width={400}
              height={128}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <h3 className="font-semibold">{course.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{course.instructor}</p>
          <div className="mt-4 flex items-center justify-between">
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {course.level}
            </span>
            <span className="font-bold">{course.price}</span>
          </div>
          <Button asChild className="mt-4 w-full" variant="outline">
            <Link href={`/courses/${course.slug}`}>Explore</Link>
          </Button>
        </div>
      ))}
    </div>
    <div className="mt-12 text-center">
      <Button asChild size="lg" variant="outline">
        <Link href="/courses">View All Courses</Link>
      </Button>
    </div>
  </div>
</section>

      {/* CTA Section */}
      <section className="bg-primary px-4 py-20 sm:px-6 lg:px-8 text-primary-foreground">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to Level Up Your Skills?</h2>
          <p className="mt-6 text-lg opacity-90">Join thousands of students learning advanced tech skills at Kool Tech Academy</p>
          <Button asChild size="lg" className="mt-8 bg-secondary hover:bg-secondary/90 text-secondary-foreground">
            <Link href="/register">Start Learning Today</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-4 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
                  KT
                </div>
                <span className="font-bold">Kool Tech</span>
              </div>
              <p className="text-sm text-muted-foreground">Learn advanced tech skills from industry experts.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Courses</Link></li>
                <li><Link href="#" className="hover:text-primary">Pricing</Link></li>
                <li><Link href="#" className="hover:text-primary">Resources</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">About</Link></li>
                <li><Link href="#" className="hover:text-primary">Blog</Link></li>
                <li><Link href="#" className="hover:text-primary">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Privacy</Link></li>
                <li><Link href="#" className="hover:text-primary">Terms</Link></li>
                <li><Link href="#" className="hover:text-primary">Support</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Kool Tech Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
