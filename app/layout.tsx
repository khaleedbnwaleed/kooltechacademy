import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { AuthProvider } from '@/app/providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kool Tech Academy - Learn Advanced Tech Skills',
  description: 'Premium learning platform for advanced tech education with AI-powered tutoring, industry experts, and hands-on projects',
  generator: 'v0.app',
  icons: {
    icon: '/Logo.png',
    apple: '/Logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: { color: '#0B9A45' },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-white">
      <body className="antialiased bg-white text-foreground">
        <AuthProvider>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </AuthProvider>
      </body>
    </html>
  )
}
