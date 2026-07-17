'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Search, Filter, ChevronDown, Star, Users } from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'

const COURSES = [
  { id: 1, title: 'React Advanced Patterns', instructor: 'Sarah Chen', level: 'Advanced', price: 79, rating: 4.9, students: 2543, category: 'Frontend' },
  { id: 2, title: 'Full-Stack Web Development', instructor: 'Mike Johnson', level: 'Intermediate', price: 99, rating: 4.8, students: 3421, category: 'Full-Stack' },
  { id: 3, title: 'AI & Machine Learning Basics', instructor: 'Dr. Aisha Patel', level: 'Beginner', price: 89, rating: 4.7, students: 1823, category: 'AI/ML' },
  { id: 4, title: 'AWS Cloud Architecture', instructor: 'James Wilson', level: 'Advanced', price: 99, rating: 4.8, students: 1542, category: 'Cloud' },
  { id: 5, title: 'Mobile App Development', instructor: 'Emma Rodriguez', level: 'Intermediate', price: 79, rating: 4.6, students: 2187, category: 'Mobile' },
  { id: 6, title: 'DevOps & Docker', instructor: 'Alex Kumar', level: 'Advanced', price: 89, rating: 4.8, students: 987, category: 'DevOps' },
  { id: 7, title: 'Python for Data Science', instructor: 'Dr. Lisa Wang', level: 'Intermediate', price: 79, rating: 4.7, students: 3654, category: 'Data Science' },
  { id: 8, title: 'TypeScript Mastery', instructor: 'David Martinez', level: 'Advanced', price: 69, rating: 4.9, students: 1234, category: 'Frontend' },
  { id: 9, title: 'API Design & REST', instructor: 'Chris Thompson', level: 'Intermediate', price: 79, rating: 4.6, students: 876, category: 'Backend' },
]

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Full-Stack', 'Mobile', 'Cloud', 'DevOps', 'Data Science', 'AI/ML']
const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced']

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedLevel, setSelectedLevel] = useState('All')
  const [sortBy, setSortBy] = useState('popular')

  const filteredCourses = COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel
    return matchesSearch && matchesCategory && matchesLevel
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price
    if (sortBy === 'price-high') return b.price - a.price
    if (sortBy === 'rating') return b.rating - a.rating
    return b.students - a.students
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <BrandLogo />
            <div className="flex items-center gap-4">
              <Link href="/login" className="hover:text-primary transition-colors">Sign In</Link>
              <Button asChild size="sm">
                <Link href="/register">Join Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Explore Courses</h1>
          <p className="text-muted-foreground">Discover 200+ courses from industry experts</p>
        </div>

        {/* Search and Filters */}
        <div className="space-y-6 mb-12">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search courses or instructors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Category</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === cat
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border border-border hover:bg-accent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Level and Sort Filters */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Level Filter */}
            <div>
              <label className="text-sm font-medium block mb-2">Level</label>
              <div className="flex flex-wrap gap-2">
                {LEVELS.map((level) => (
                  <button
                    key={level}
                    onClick={() => setSelectedLevel(level)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedLevel === level
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-card border border-border hover:bg-accent'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Dropdown */}
            <div>
              <label htmlFor="sort" className="text-sm font-medium block mb-2">Sort By</label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            Showing {filteredCourses.length} of {COURSES.length} courses
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <Link key={course.id} href={`/courses/${course.id}`}>
              <div className="rounded-lg border border-border bg-card overflow-hidden hover:shadow-lg hover:border-primary transition-all h-full flex flex-col cursor-pointer">
                {/* Course Image */}
                <div className="h-40 bg-gradient-to-br from-primary/10 to-secondary/10" />

                {/* Course Info */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-lg leading-tight flex-1">{course.title}</h3>
                    <span className="inline-block px-2 py-1 rounded bg-primary/10 text-xs font-medium text-primary whitespace-nowrap">
                      {course.level}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4">{course.instructor}</p>

                  {/* Rating and Students */}
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                    <span className="text-xl font-bold text-primary">${course.price}</span>
                    <Button size="sm" variant="outline">
                      Explore
                    </Button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No courses found matching your criteria.</p>
            <Button asChild variant="outline" className="mt-6">
              <button onClick={() => {
                setSearchQuery('')
                setSelectedCategory('All')
                setSelectedLevel('All')
              }}>
                Clear Filters
              </button>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
