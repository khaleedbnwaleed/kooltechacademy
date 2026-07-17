'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  DollarSign, 
  Settings, 
  LogOut,
  Menu,
  X,
  Bell,
  User,
  Search,
  TrendingUp,
  ShieldCheck,
  HelpCircle,
  ChevronRight,
  ChevronDown,
  BarChart3,
  FileText,
  Award
} from 'lucide-react'
import { useAuth } from '@/app/providers'
import { Button } from '@/components/ui/button'

interface NavItem {
  name: string
  href: string
  icon: React.ElementType
  subItems?: { name: string; href: string }[]
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [expandedItems, setExpandedItems] = useState<string[]>(['Users', 'Courses'])
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()

  // Check if user is admin
  useEffect(() => {
    if (user && user.role !== 'admin') {
      router.push('/dashboard')
    }
    if (!user) {
      router.push('/login')
    }
  }, [user, router])

  const navigation: NavItem[] = [
    {
      name: 'Dashboard',
      href: '/admin/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'Courses',
      href: '/admin/courses',
      icon: BookOpen,
      subItems: [
        { name: 'All Courses', href: '/admin/courses' },
        { name: 'Add Course', href: '/admin/courses/add' },
        { name: 'Categories', href: '/admin/courses/categories' },
      ],
    },
    {
      name: 'Users',
      href: '/admin/users',
      icon: Users,
      subItems: [
        { name: 'All Users', href: '/admin/users' },
        { name: 'Students', href: '/admin/users/students' },
        { name: 'Instructors', href: '/admin/users/instructors' },
        { name: 'Admins', href: '/admin/users/admins' },
      ],
    },
    {
      name: 'Payments',
      href: '/admin/payments',
      icon: DollarSign,
      subItems: [
        { name: 'Transactions', href: '/admin/payments' },
        { name: 'Refunds', href: '/admin/payments/refunds' },
        { name: 'Payouts', href: '/admin/payments/payouts' },
      ],
    },
    {
      name: 'Analytics',
      href: '/admin/analytics',
      icon: TrendingUp,
      subItems: [
        { name: 'Reports', href: '/admin/analytics' },
        { name: 'Revenue', href: '/admin/analytics/revenue' },
        { name: 'Enrollments', href: '/admin/analytics/enrollments' },
      ],
    },
    {
      name: 'Settings',
      href: '/admin/settings',
      icon: Settings,
    },
  ]

  const isActive = (href: string) => {
    return pathname === href || pathname?.startsWith(href + '/')
  }

  const toggleExpand = (name: string) => {
    setExpandedItems(prev =>
      prev.includes(name)
        ? prev.filter(item => item !== name)
        : [...prev, name]
    )
  }

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  // If not admin, don't render
  if (!user || user.role !== 'admin') {
    return null
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 transform border-r border-border bg-white transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header with Logo */}
        <div className="flex h-16 items-center justify-between border-b border-border px-6">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <Image
              src="/Logo.png"
              alt="Kool Tech Academy"
              width={36}
              height={36}
              className="h-9 w-9 rounded-lg object-contain"
            />
            <div className="flex flex-col">
              <span className="font-bold text-foreground text-sm leading-tight">Kool Tech</span>
              <span className="text-[10px] text-muted-foreground leading-tight">Admin Panel</span>
            </div>
          </Link>
          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const hasSubItems = item.subItems && item.subItems.length > 0
              const isExpanded = expandedItems.includes(item.name)
              const active = isActive(item.href)

              return (
                <div key={item.name}>
                  {hasSubItems ? (
                    <>
                      <button
                        onClick={() => toggleExpand(item.name)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:bg-primary/10 ${
                          active ? 'bg-primary/10 text-primary' : 'text-foreground/70'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="h-5 w-5" />
                          <span>{item.name}</span>
                        </div>
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </button>
                      {isExpanded && (
                        <div className="mt-1 ml-6 space-y-1 border-l border-border/50 pl-3">
                          {item.subItems?.map((subItem) => (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              className={`block rounded-lg px-3 py-2 text-sm transition-all hover:bg-primary/10 ${
                                isActive(subItem.href)
                                  ? 'bg-primary/10 text-primary'
                                  : 'text-muted-foreground hover:text-foreground'
                              }`}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:bg-primary/10 ${
                        active ? 'bg-primary/10 text-primary' : 'text-foreground/70'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.name}</span>
                    </Link>
                  )}
                </div>
              )
            })}
          </div>
        </nav>

        {/* Sidebar Footer - User Profile & Logout */}
        <div className="border-t border-border p-4">
          <div className="rounded-lg bg-primary/5 p-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary font-semibold text-sm">
                {user?.name?.charAt(0) || 'A'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate text-foreground">{user?.name || 'Admin'}</p>
                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="mt-3 w-full justify-center text-muted-foreground hover:text-foreground hover:bg-primary/10"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-40 border-b border-border bg-white/90 backdrop-blur-sm">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-4">
              <button
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-6 w-6 text-foreground" />
              </button>
              <div className="hidden sm:block">
                <h1 className="text-sm font-semibold text-foreground">
                  {navigation.find(item => isActive(item.href))?.name || 'Dashboard'}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="hidden md:flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>

              {/* Notifications */}
              <button className="relative rounded-full p-2 hover:bg-primary/10 transition-colors">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
              </button>

              {/* Help */}
              <button className="rounded-full p-2 hover:bg-primary/10 transition-colors">
                <HelpCircle className="h-5 w-5 text-muted-foreground" />
              </button>

              {/* User Avatar */}
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                {user?.name?.charAt(0) || 'A'}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  )
}