'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'
import MotionWrapper from '@/components/animations/MotionWrapper'

export default function CTASection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section className="section-padding bg-gradient-to-br from-primary-600 via-primary-500 to-amber-500 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <MotionWrapper>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-semibold mb-6">
              Limited Early Access
            </span>
          </MotionWrapper>

          <MotionWrapper delay={0.1}>
            <h2 className="font-heading text-display-sm md:text-display-md font-bold text-white mb-4">
              Ready to Reclaim Your Evenings?
            </h2>
          </MotionWrapper>

          <MotionWrapper delay={0.2}>
            <p className="text-primary-100 text-body-lg mb-8 leading-relaxed">
              Join 10,000+ primary school teachers who've already saved thousands of hours and rediscovered their love of teaching.
            </p>
          </MotionWrapper>

          <MotionWrapper delay={0.3}>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@primaryschool.edu"
                  required
                  className="flex-1 px-5 py-4 rounded-2xl bg-white/90 text-warmGray placeholder:text-warmGray-300 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
                />
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-navy text-white font-semibold rounded-2xl hover:bg-navy-600 transition-colors duration-200 whitespace-nowrap"
                >
                  Get Early Access
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center justify-center gap-3 py-4 text-white"
              >
                <CheckCircle className="w-6 h-6" />
                <span className="text-lg font-semibold">You're on the list! We'll be in touch soon.</span>
              </motion.div>
            )}
            <p className="text-primary-200 text-xs mt-3">
              No spam, ever. Unsubscribe in one click. We respect your inbox.
            </p>
          </MotionWrapper>
        </div>
      </div>
    </section>
  )
}
