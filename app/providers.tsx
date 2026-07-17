'use client'

import { ReactNode, createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface User {
  id: string
  email: string
  name: string
  role: 'student' | 'instructor' | 'admin'
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (fullName: string, email: string, password: string, role: 'student' | 'instructor') => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check if user is logged in on mount
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Check for admin credentials
      if (email === 'admin@kooltech.com' && password === 'admin123') {
        const mockUser: User = {
          id: 'admin-1',
          email,
          name: 'Admin',
          role: 'admin',
        }
        setUser(mockUser)
        localStorage.setItem('user', JSON.stringify(mockUser))
        router.push('/admin/dashboard')
        return
      }
      
      // Mock user data based on email for regular users
      const mockUser: User = {
        id: '1',
        email,
        name: email.split('@')[0],
        role: 'student',
      }
      
      setUser(mockUser)
      localStorage.setItem('user', JSON.stringify(mockUser))
      router.push('/dashboard')
    } catch (error) {
      console.error('Login failed:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const register = async (fullName: string, email: string, password: string, role: 'student' | 'instructor') => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockUser: User = {
        id: Math.random().toString(),
        email,
        name: fullName,
        role,
      }
      
      setUser(mockUser)
      localStorage.setItem('user', JSON.stringify(mockUser))
      
      if (role === 'instructor') {
        router.push('/instructor/dashboard')
      } else {
        router.push('/dashboard')
      }
    } catch (error) {
      console.error('Registration failed:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
    router.push('/')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
