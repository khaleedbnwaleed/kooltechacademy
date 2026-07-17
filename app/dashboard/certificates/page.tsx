'use client'

import Link from 'next/link'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import { Download, Share2, Award, Calendar, User } from 'lucide-react'

export default function CertificatesPage() {
  const certificates = [
    {
      id: 1,
      courseTitle: 'React Advanced Patterns',
      completedDate: '2024-03-15',
      certificateId: 'CERT-2024-001',
      instructor: 'Sarah Chen',
      grade: 'A+',
      hours: 28.75,
    },
    {
      id: 2,
      courseTitle: 'AWS Cloud Architecture',
      completedDate: '2024-02-20',
      certificateId: 'CERT-2024-002',
      instructor: 'James Wilson',
      grade: 'A',
      hours: 35.5,
    },
    {
      id: 3,
      courseTitle: 'Python Fundamentals',
      completedDate: '2024-01-10',
      certificateId: 'CERT-2024-003',
      instructor: 'Dr. Lisa Wang',
      grade: 'A+',
      hours: 24.25,
    },
  ]

  return (
    <DashboardLayout userRole="student" userName="Sarah">
      <div className="max-w-7xl space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">My Certificates</h1>
          <p className="text-muted-foreground">Showcase your achievements and share your certifications</p>
        </div>

        {/* Certificates Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert) => (
            <div key={cert.id} className="rounded-lg border border-border bg-card overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
              {/* Certificate Preview */}
              <div className="aspect-video bg-gradient-to-br from-primary/20 via-secondary/20 to-primary/10 flex items-center justify-center relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 opacity-20">
                  <Award className="h-12 w-12 text-primary" />
                </div>
                <div className="absolute bottom-4 left-4 opacity-10">
                  <Award className="h-16 w-16 text-secondary" />
                </div>
                {/* Certificate Text */}
                <div className="text-center z-10">
                  <Award className="h-10 w-10 text-primary mx-auto mb-3" />
                  <p className="font-bold text-sm">Certificate of Achievement</p>
                </div>
              </div>

              {/* Certificate Info */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-semibold text-lg mb-1 line-clamp-2">{cert.courseTitle}</h3>
                <p className="text-xs text-muted-foreground mb-4">by {cert.instructor}</p>

                {/* Certificate Details */}
                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Completed: {new Date(cert.completedDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span>ID: {cert.certificateId}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground">Grade</p>
                      <p className="font-semibold text-primary">{cert.grade}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Hours</p>
                      <p className="font-semibold text-primary">{cert.hours}h</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-auto">
                  <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90" variant="default">
                    <Download className="h-4 w-4 mr-1" />
                    Download
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Share2 className="h-4 w-4 mr-1" />
                    Share
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State - Only show if no certificates */}
        {certificates.length === 0 && (
          <div className="rounded-lg border border-border bg-card/50 p-12 text-center">
            <Award className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold mb-2">No certificates yet</h3>
            <p className="text-muted-foreground mb-6">Complete your first course to earn your certificate of achievement!</p>
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/dashboard/learning">Continue Learning</Link>
            </Button>
          </div>
        )}

        {/* Share Section */}
        <div className="rounded-lg border border-border bg-card p-8">
          <h2 className="text-2xl font-bold mb-4">Share Your Achievements</h2>
          <p className="text-muted-foreground mb-6">Let your network know about your new skills and certifications.</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" className="gap-2">
              <Share2 className="h-4 w-4" />
              Share on LinkedIn
            </Button>
            <Button variant="outline" className="gap-2">
              <Share2 className="h-4 w-4" />
              Share on Twitter
            </Button>
            <Button variant="outline" className="gap-2">
              <Share2 className="h-4 w-4" />
              Copy Verification Link
            </Button>
          </div>
        </div>

        {/* Certificate Info */}
        <div className="rounded-lg border border-border bg-primary/5 p-8">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            About Your Certificates
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>✓ All certificates are verified and can be added to your LinkedIn profile</li>
            <li>✓ Each certificate includes your unique ID for verification</li>
            <li>✓ You can share your certificates with employers and peers</li>
            <li>✓ Certificates are valid for life and never expire</li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  )
}
