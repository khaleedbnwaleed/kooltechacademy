'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Lock, CheckCircle2, Zap, BookOpen } from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [isProcessing, setIsProcessing] = useState(false)

  const course = {
    id: 1,
    title: 'React Advanced Patterns',
    price: 79,
    instructor: 'Sarah Chen',
    level: 'Advanced',
    lessons: 42,
    students: 2543,
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    // TODO: Process payment
    setTimeout(() => setIsProcessing(false), 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <BrandLogo />
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Link href={`/courses/${course.id}`} className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-8">
          <ArrowLeft className="h-4 w-4" />
          Back to Course
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Summary */}
            <div className="rounded-lg border border-border bg-card p-6">
              <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
              <div className="flex items-center gap-4 pb-6 border-b border-border">
                <div className="h-20 w-20 rounded-lg bg-blue-500/10" />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{course.title}</h3>
                  <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                  <div className="flex gap-2 mt-2">
                    <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary">{course.level}</span>
                    <span className="text-xs px-2 py-1 rounded bg-muted">{course.lessons} lessons</span>
                  </div>
                </div>
              </div>
              <div className="pt-6 space-y-2">
                <div className="flex justify-between">
                  <span>Course Price</span>
                  <span className="font-semibold">${course.price}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span className="font-semibold">${Math.round(course.price * 0.1)}</span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">${course.price + Math.round(course.price * 0.1)}</span>
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="rounded-lg border border-border bg-card p-6">
              <h2 className="text-2xl font-bold mb-4">Payment Method</h2>
              <div className="space-y-3">
                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors" style={{ borderColor: paymentMethod === 'card' ? '#0B9A45' : '#E5E7EB' }}>
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="h-4 w-4 mr-3"
                  />
                  <span className="font-medium">Credit/Debit Card</span>
                </label>

                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors" style={{ borderColor: paymentMethod === 'paystack' ? '#0B9A45' : '#E5E7EB' }}>
                  <input
                    type="radio"
                    name="payment"
                    value="paystack"
                    checked={paymentMethod === 'paystack'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="h-4 w-4 mr-3"
                  />
                  <span className="font-medium">Paystack</span>
                </label>

                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors" style={{ borderColor: paymentMethod === 'flutterwave' ? '#0B9A45' : '#E5E7EB' }}>
                  <input
                    type="radio"
                    name="payment"
                    value="flutterwave"
                    checked={paymentMethod === 'flutterwave'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="h-4 w-4 mr-3"
                  />
                  <span className="font-medium">Flutterwave</span>
                </label>

                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors" style={{ borderColor: paymentMethod === 'bank' ? '#0B9A45' : '#E5E7EB' }}>
                  <input
                    type="radio"
                    name="payment"
                    value="bank"
                    checked={paymentMethod === 'bank'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="h-4 w-4 mr-3"
                  />
                  <span className="font-medium">Bank Transfer</span>
                </label>
              </div>
            </div>

            {/* Payment Form */}
            {paymentMethod === 'card' && (
              <form onSubmit={handleSubmit} className="rounded-lg border border-border bg-card p-6 space-y-4">
                <h3 className="font-semibold">Card Details</h3>
                <div>
                  <label className="block text-sm font-medium mb-2">Cardholder Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Card Number</label>
                  <input
                    type="text"
                    placeholder="4532 1234 5678 9010"
                    className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">CVC</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>
              </form>
            )}

            {paymentMethod !== 'card' && (
              <div className="rounded-lg border border-border bg-card p-6">
                <p className="text-muted-foreground text-center py-8">
                  You will be redirected to {paymentMethod === 'paystack' ? 'Paystack' : paymentMethod === 'flutterwave' ? 'Flutterwave' : 'your bank'} to complete the payment.
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Security Badge */}
              <div className="rounded-lg border border-border bg-card p-4">
                <div className="flex items-center gap-2 text-sm text-green-600 mb-2">
                  <Lock className="h-4 w-4" />
                  <span className="font-medium">Secure Payment</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Your payment information is encrypted and secure. We never store your full card details.
                </p>
              </div>

              {/* Course Benefits */}
              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="font-semibold mb-3">What You&apos;ll Get</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Lifetime access to all course content</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Course certificate upon completion</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Access to code projects and resources</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>30-day money-back guarantee</span>
                  </li>
                </ul>
              </div>

              {/* CTA Button */}
              <Button
                onClick={handleSubmit}
                disabled={isProcessing}
                className="w-full bg-primary hover:bg-primary/90 h-12 text-base"
              >
                {isProcessing ? 'Processing...' : `Pay $${course.price + Math.round(course.price * 0.1)}`}
              </Button>

              {/* Trust Signals */}
              <div className="space-y-3 pt-4 border-t border-border">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Trusted by 50,000+ students</p>
                  <div className="flex gap-2 justify-center mt-2">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div key={i} className="w-6 h-6 rounded-full bg-yellow-400/30" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
