'use client'

import { Button } from '@/components/ui/button'
import { Save, X } from 'lucide-react'

export default function AddCoursePage() {
  return (
    <div className="mx-auto max-w-4xl flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Add New Course</h1>
          <p className="text-muted-foreground">Create a new course for the platform</p>
        </div>
        <Button variant="outline">
          <X className="mr-2 h-4 w-4" />
          Cancel
        </Button>
      </div>

      <div className="rounded-2xl border border-border/70 bg-card/80 p-6">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Course Title</label>
            <input
              type="text"
              placeholder="Enter course title"
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              rows={4}
              placeholder="Enter course description"
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary">
                <option>Select category</option>
                <option>Web Development</option>
                <option>Data Science</option>
                <option>Cloud Computing</option>
                <option>Mobile Development</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Price</label>
              <input
                type="text"
                placeholder="$0.00"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Instructor</label>
            <select className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary">
              <option>Select instructor</option>
              <option>Sarah Chen</option>
              <option>Mike Johnson</option>
              <option>Dr. Aisha Patel</option>
            </select>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-border">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Save className="mr-2 h-4 w-4" />
              Create Course
            </Button>
            <Button variant="outline">Save as Draft</Button>
          </div>
        </div>
      </div>
    </div>
  )
}