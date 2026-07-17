'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import {
  ArrowLeft,
  Save,
  X,
  Plus,
  Trash2,
  Upload,
  FileText,
  Video,
  BookOpen,
  Tag,
  DollarSign,
  Users,
  Clock,
  Globe,
  CheckCircle,
  AlertCircle,
  ChevronDown,
  HelpCircle
} from 'lucide-react'

export default function NewCoursePage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [courseData, setCourseData] = useState({
    title: '',
    subtitle: '',
    description: '',
    category: '',
    level: '',
    price: '',
    language: 'English',
    duration: '',
    objectives: [''],
    requirements: [''],
    targetAudience: [''],
    isPublished: false
  })

  const [sections, setSections] = useState([
    {
      id: 1,
      title: 'Introduction',
      lectures: [
        { id: 1, title: 'Welcome to the Course', type: 'video', duration: '05:00', isFree: true },
        { id: 2, title: 'Course Overview', type: 'video', duration: '08:30', isFree: true }
      ]
    }
  ])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setCourseData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleArrayChange = (index: number, value: string, field: string) => {
    setCourseData(prev => ({
      ...prev,
      [field]: prev[field as keyof typeof prev].map((item: string, i: number) =>
        i === index ? value : item
      )
    }))
  }

  const addArrayItem = (field: string) => {
    setCourseData(prev => ({
      ...prev,
      [field]: [...(prev[field as keyof typeof prev] as string[]), '']
    }))
  }

  const removeArrayItem = (index: number, field: string) => {
    setCourseData(prev => ({
      ...prev,
      [field]: (prev[field as keyof typeof prev] as string[]).filter((_, i) => i !== index)
    }))
  }

  const addSection = () => {
    setSections([
      ...sections,
      {
        id: sections.length + 1,
        title: `Section ${sections.length + 1}`,
        lectures: []
      }
    ])
  }

  const removeSection = (id: number) => {
    setSections(sections.filter(section => section.id !== id))
  }

  const addLecture = (sectionId: number) => {
    setSections(sections.map(section => {
      if (section.id === sectionId) {
        return {
          ...section,
          lectures: [
            ...section.lectures,
            { id: section.lectures.length + 1, title: 'New Lecture', type: 'video', duration: '00:00', isFree: false }
          ]
        }
      }
      return section
    }))
  }

  const removeLecture = (sectionId: number, lectureId: number) => {
    setSections(sections.map(section => {
      if (section.id === sectionId) {
        return {
          ...section,
          lectures: section.lectures.filter(lecture => lecture.id !== lectureId)
        }
      }
      return section
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    // Redirect to courses list
    router.push('/instructor/courses')
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl flex flex-col gap-6 pb-10">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Link href="/instructor/courses" className="rounded-full p-2 hover:bg-primary/10 transition-colors">
                <ArrowLeft className="h-5 w-5 text-muted-foreground" />
              </Link>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Create New Course</h1>
                <p className="text-muted-foreground">Share your knowledge with the world</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => router.push('/instructor/courses')}>
              <X className="mr-2 h-4 w-4" />
              Cancel
            </Button>
            <Button 
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Course
                </>
              )}
            </Button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
            <h2 className="text-lg font-semibold mb-4">Basic Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Course Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={courseData.title}
                  onChange={handleInputChange}
                  placeholder="e.g. React Advanced Patterns"
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Subtitle</label>
                <input
                  type="text"
                  name="subtitle"
                  value={courseData.subtitle}
                  onChange={handleInputChange}
                  placeholder="A subtitle that describes your course"
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="description"
                  value={courseData.description}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="What will students learn in this course?"
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="category"
                    value={courseData.category}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
                    required
                  >
                    <option value="">Select category</option>
                    <option value="web-development">Web Development</option>
                    <option value="data-science">Data Science</option>
                    <option value="cloud-computing">Cloud Computing</option>
                    <option value="mobile-development">Mobile Development</option>
                    <option value="devops">DevOps</option>
                    <option value="ai-ml">AI & Machine Learning</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Level <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="level"
                    value={courseData.level}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
                    required
                  >
                    <option value="">Select level</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                    <option value="all-levels">All Levels</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-sm font-medium mb-2">Price <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <input
                      type="number"
                      name="price"
                      value={courseData.price}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      className="w-full rounded-lg border border-border bg-background pl-8 pr-4 py-2.5 text-sm outline-none focus:border-primary"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Language</label>
                  <select
                    name="language"
                    value={courseData.language}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
                  >
                    <option value="English">English</option>
                    <option value="Spanish">Spanish</option>
                    <option value="French">French</option>
                    <option value="German">German</option>
                    <option value="Chinese">Chinese</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Duration (hours)</label>
                  <input
                    type="text"
                    name="duration"
                    value={courseData.duration}
                    onChange={handleInputChange}
                    placeholder="e.g. 10.5"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Learning Objectives */}
          <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
            <h2 className="text-lg font-semibold mb-4">Learning Objectives</h2>
            <p className="text-sm text-muted-foreground mb-4">What will students learn from your course?</p>
            {courseData.objectives.map((objective, index) => (
              <div key={index} className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  value={objective}
                  onChange={(e) => handleArrayChange(index, e.target.value, 'objectives')}
                  placeholder={`Objective ${index + 1}`}
                  className="flex-1 rounded-lg border border-border bg-background px-4 py-2 text-sm outline-none focus:border-primary"
                />
                {courseData.objectives.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeArrayItem(index, 'objectives')}
                    className="rounded-lg p-2 hover:bg-red-500/10 text-red-500 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => addArrayItem('objectives')}
              className="mt-2"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Objective
            </Button>
          </div>

          {/* Requirements */}
          <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
            <h2 className="text-lg font-semibold mb-4">Requirements</h2>
            <p className="text-sm text-muted-foreground mb-4">What prerequisites are needed?</p>
            {courseData.requirements.map((requirement, index) => (
              <div key={index} className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  value={requirement}
                  onChange={(e) => handleArrayChange(index, e.target.value, 'requirements')}
                  placeholder={`Requirement ${index + 1}`}
                  className="flex-1 rounded-lg border border-border bg-background px-4 py-2 text-sm outline-none focus:border-primary"
                />
                {courseData.requirements.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeArrayItem(index, 'requirements')}
                    className="rounded-lg p-2 hover:bg-red-500/10 text-red-500 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => addArrayItem('requirements')}
              className="mt-2"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Requirement
            </Button>
          </div>

          {/* Course Content */}
          <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Course Content</h2>
                <p className="text-sm text-muted-foreground">Create sections and lectures</p>
              </div>
              <Button type="button" variant="outline" onClick={addSection}>
                <Plus className="mr-2 h-4 w-4" />
                Add Section
              </Button>
            </div>

            {sections.map((section) => (
              <div key={section.id} className="mb-4 rounded-xl border border-border/60 bg-background/50 p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3 flex-1">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <input
                      type="text"
                      value={section.title}
                      onChange={(e) => {
                        setSections(sections.map(s =>
                          s.id === section.id ? { ...s, title: e.target.value } : s
                        ))
                      }}
                      placeholder="Section title"
                      className="flex-1 rounded-lg border border-border bg-background px-3 py-1.5 text-sm outline-none focus:border-primary"
                    />
                  </div>
                  {sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSection(section.id)}
                      className="rounded-lg p-1.5 hover:bg-red-500/10 text-red-500 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="space-y-2 ml-8">
                  {section.lectures.map((lecture) => (
                    <div key={lecture.id} className="flex items-center gap-3 rounded-lg border border-border/40 bg-background p-3">
                      <Video className="h-4 w-4 text-muted-foreground" />
                      <input
                        type="text"
                        value={lecture.title}
                        onChange={(e) => {
                          setSections(sections.map(s =>
                            s.id === section.id ? {
                              ...s,
                              lectures: s.lectures.map(l =>
                                l.id === lecture.id ? { ...l, title: e.target.value } : l
                              )
                            } : s
                          ))
                        }}
                        placeholder="Lecture title"
                        className="flex-1 rounded border border-border bg-background px-3 py-1 text-sm outline-none focus:border-primary"
                      />
                      <input
                        type="text"
                        value={lecture.duration}
                        onChange={(e) => {
                          setSections(sections.map(s =>
                            s.id === section.id ? {
                              ...s,
                              lectures: s.lectures.map(l =>
                                l.id === lecture.id ? { ...l, duration: e.target.value } : l
                              )
                            } : s
                          ))
                        }}
                        placeholder="00:00"
                        className="w-20 rounded border border-border bg-background px-2 py-1 text-sm outline-none focus:border-primary"
                      />
                      <button
                        type="button"
                        onClick={() => removeLecture(section.id, lecture.id)}
                        className="rounded-lg p-1 hover:bg-red-500/10 text-red-500 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => addLecture(section.id)}
                    className="text-primary"
                  >
                    <Plus className="mr-1 h-3 w-3" />
                    Add Lecture
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Save Button */}
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => router.push('/instructor/courses')}>
              Cancel
            </Button>
            <Button 
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Course
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}