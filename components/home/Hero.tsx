'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Play, BookOpen, GraduationCap, Lightbulb, Star, Users, Sparkles } from 'lucide-react'

const floatingElements = [
  { icon: BookOpen, x: '8%', y: '20%', delay: 0, size: 'w-12 h-12' },
  { icon: GraduationCap, x: '85%', y: '15%', delay: 1, size: 'w-14 h-14' },
  { icon: Lightbulb, x: '78%', y: '65%', delay: 2, size: 'w-10 h-10' },
  { icon: Star, x: '12%', y: '70%', delay: 1.5, size: 'w-8 h-8' },
  { icon: Sparkles, x: '50%', y: '10%', delay: 0.5, size: 'w-9 h-9' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-warm pt-20">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-primary-100 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-20 -left-20 w-80 h-80 bg-amber-100 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-peach rounded-full blur-3xl"
        />
      </div>

      {/* Floating icons */}
      {floatingElements.map(({ icon: Icon, x, y, delay, size }, i) => (
        <motion.div
          key={i}
          style={{ left: x, top: y }}
          animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut', delay }}
          className="absolute hidden lg:flex items-center justify-center"
        >
          <div className={`${size} rounded-2xl bg-white/70 backdrop-blur-sm shadow-warm-md flex items-center justify-center`}>
            <Icon className="w-1/2 h-1/2 text-primary" />
          </div>
        </motion.div>
      ))}

      {/* Content */}
      <div className="container-custom relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-primary-200 text-primary font-semibold text-sm shadow-warm-sm mb-8"
          >
            <Sparkles className="w-4 h-4" />
            Trusted by 10,000+ primary school teachers worldwide
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-display-md md:text-display-lg lg:text-display-xl font-bold text-navy leading-tight mb-6"
          >
            AI Support Built for{' '}
            <span className="relative">
              <span className="gradient-text">Primary Teachers</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-orange rounded-full origin-left"
              />
            </span>
            {''}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-serif text-body-lg md:text-xl text-warmGray-400 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Built for Foundation to Year 6 teachers — TeachAI helps you create engaging lessons, track every child's progress, and handle the paperwork so you can focus on what matters most: your students.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
          >
            <Link href="/contact" className="btn-primary text-base px-8 py-4 w-full sm:w-auto">
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="btn-secondary text-base px-8 py-4 w-full sm:w-auto flex items-center justify-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Play className="w-3 h-3 text-white fill-white ml-0.5" />
              </div>
              Watch Demo
            </button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-warmGray-400"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className={`w-7 h-7 rounded-full border-2 border-white bg-gradient-to-br ${['from-primary-300 to-primary-500', 'from-amber-300 to-amber-500', 'from-sage-light to-sage', 'from-navy-200 to-navy-400'][i]}`} />
                ))}
              </div>
              <span><strong className="text-navy">10,000+</strong> primary teachers joined</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber fill-amber" />
              ))}
              <span className="ml-1"><strong className="text-navy">4.9/5</strong> rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <span><strong className="text-navy">500+</strong> schools worldwide</span>
            </div>
          </motion.div>
        </div>

        {/* Hero visual placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 relative max-w-5xl mx-auto"
        >
          <div className="rounded-3xl bg-white shadow-warm-2xl border border-cream-300 overflow-hidden">
            <div className="h-8 bg-beige flex items-center gap-2 px-4 border-b border-cream-300">
              {['bg-coral', 'bg-amber', 'bg-sage'].map((c, i) => (
                <div key={i} className={`w-3 h-3 rounded-full ${c}`} />
              ))}
              <div className="flex-1 mx-4 h-5 bg-cream rounded-md" />
            </div>
            <div className="p-8 bg-gradient-warm min-h-[320px] flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-orange-deep flex items-center justify-center shadow-glow">
                  <GraduationCap className="w-10 h-10 text-white" />
                </div>
                <div className="space-y-2">
                  <div className="h-4 bg-primary-100 rounded-full w-64 mx-auto" />
                  <div className="h-3 bg-beige-300 rounded-full w-48 mx-auto" />
                  <div className="h-3 bg-beige-300 rounded-full w-56 mx-auto" />
                </div>
                <div className="flex gap-3 justify-center pt-2">
                  <div className="h-9 px-6 bg-gradient-orange-deep rounded-xl flex items-center">
                    <div className="h-3 w-24 bg-white/50 rounded" />
                  </div>
                  <div className="h-9 px-6 border-2 border-primary rounded-xl flex items-center">
                    <div className="h-3 w-20 bg-primary-200 rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Glow effect */}
          <div className="absolute -inset-4 bg-gradient-orange opacity-10 blur-3xl rounded-3xl -z-10" />
        </motion.div>
      </div>
    </section>
  )
}
