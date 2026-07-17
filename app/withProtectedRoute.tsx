'use client'

import { useAuth } from '@/app/providers'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export function withProtectedRoute<P extends object>(
  Component: React.ComponentType<P>,
  requiredRole?: 'student' | 'instructor' | 'admin'
) {
  return function ProtectedComponent(props: P) {
    const { user, loading } = useAuth()
    const router = useRouter()

    useEffect(() => {
      if (!loading) {
        if (!user) {
          router.push('/login')
        } else if (requiredRole && user.role !== requiredRole) {
          router.push('/')
        }
      }
    }, [user, loading, router, requiredRole])

    if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin">
              <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
            </div>
            <p className="mt-4 text-muted-foreground">Loading...</p>
          </div>
        </div>
      )
    }

    if (!user) {
      return null
    }

    if (requiredRole && user.role !== requiredRole) {
      return null
    }

    return <Component {...props} />
  }
}
