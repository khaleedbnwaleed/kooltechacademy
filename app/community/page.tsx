'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { MessageSquare, Heart, MessageCircle, ThumbsUp, User, Search } from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'

export default function CommunityPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const discussions = [
    {
      id: 1,
      title: 'Best practices for custom hooks in React',
      author: 'Alex Kumar',
      avatar: '👨‍💻',
      course: 'React Advanced Patterns',
      replies: 24,
      likes: 156,
      views: 2340,
      lastReply: '2 hours ago',
      excerpt: 'I&apos;m working on abstracting some complex state logic into custom hooks...',
      trending: true,
    },
    {
      id: 2,
      title: 'How to optimize large React applications?',
      author: 'Emma Wilson',
      avatar: '👩‍💼',
      course: 'React Advanced Patterns',
      replies: 18,
      likes: 124,
      views: 1890,
      lastReply: '4 hours ago',
      excerpt: 'My application is getting slow with more components. What techniques should I use...',
      trending: true,
    },
    {
      id: 3,
      title: 'Can I switch careers with just online courses?',
      author: 'Marcus Brown',
      avatar: '👨‍🎓',
      course: 'Career Guidance',
      replies: 42,
      likes: 203,
      views: 5420,
      lastReply: '1 hour ago',
      excerpt: 'I&apos;m thinking about transitioning to tech. Is learning through online courses enough...',
      trending: false,
    },
    {
      id: 4,
      title: 'AWS certification after this course?',
      author: 'Sarah Chen',
      avatar: '👩‍🔬',
      course: 'AWS Cloud Architecture',
      replies: 15,
      likes: 98,
      views: 1240,
      lastReply: '6 hours ago',
      excerpt: 'Would completing this course prepare me for the AWS Solutions Architect exam...',
      trending: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-40">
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

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Community Forum</h1>
          <p className="text-muted-foreground text-lg">Connect with other learners, ask questions, and share knowledge</p>
        </div>

        {/* Search and Create */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search discussions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <MessageSquare className="h-4 w-4 mr-2" />
            Start Discussion
          </Button>
        </div>

        {/* Filter Tags */}
        <div className="flex gap-2 flex-wrap mb-8">
          {['All', 'React', 'AWS', 'Career', 'General'].map((tag) => (
            <button
              key={tag}
              className="px-3 py-2 rounded-full text-sm border border-border hover:bg-accent transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Trending Badge */}
        <div className="mb-6 p-4 rounded-lg bg-yellow-500/10 border border-yellow-200">
          <p className="text-sm text-yellow-700">
            ✨ <span className="font-medium">Trending discussions</span> - Most active conversations this week
          </p>
        </div>

        {/* Discussions List */}
        <div className="space-y-4">
          {discussions.map((discussion) => (
            <div
              key={discussion.id}
              className="rounded-lg border border-border bg-card p-6 hover:shadow-lg hover:border-primary transition-all cursor-pointer"
            >
              <div className="flex gap-4">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-2xl">
                    {discussion.avatar}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg font-semibold line-clamp-2">{discussion.title}</h3>
                    {discussion.trending && (
                      <span className="px-2 py-1 rounded-full bg-yellow-500/10 text-yellow-700 text-xs font-medium whitespace-nowrap flex-shrink-0">
                        Trending
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{discussion.excerpt}</p>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3 flex-wrap">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      <span>{discussion.author}</span>
                    </div>
                    <span>in {discussion.course}</span>
                    <span>{discussion.lastReply}</span>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                      <MessageCircle className="h-4 w-4" />
                      <span>{discussion.replies}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{discussion.likes}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <span>{discussion.views.toLocaleString()} views</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-2 mt-12">
          <Button variant="outline" disabled>Previous</Button>
          <Button className="bg-primary hover:bg-primary/90">1</Button>
          <Button variant="outline">2</Button>
          <Button variant="outline">3</Button>
          <Button variant="outline">Next</Button>
        </div>

        {/* Community Guidelines */}
        <div className="mt-16 rounded-lg border border-border bg-card p-8">
          <h2 className="text-2xl font-bold mb-4">Community Guidelines</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>✓ Be respectful and constructive in all discussions</li>
            <li>✓ Search for existing discussions before posting duplicates</li>
            <li>✓ No spam, promotional content, or self-promotion</li>
            <li>✓ Help others by sharing your knowledge and experience</li>
            <li>✓ Report inappropriate content to moderators</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
