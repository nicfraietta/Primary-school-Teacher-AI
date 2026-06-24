'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import { TESTIMONIALS } from '@/lib/constants'
import SectionHeader from '@/components/shared/SectionHeader'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length)

  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="container-custom">
        <SectionHeader
          badge="Testimonials"
          title="Loved by educators "
          highlight="everywhere"
          subtitle="Don't take our word for it. Here's what real primary school teachers say about TeachAI."
        />

        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
              className="bg-beige rounded-3xl p-8 md:p-12 shadow-warm-xl border border-beige-300"
            >
              <Quote className="w-12 h-12 text-primary-200 mb-6" />
              <blockquote className="font-serif text-lg md:text-xl text-warmGray leading-relaxed mb-8 italic">
                "{TESTIMONIALS[current].quote}"
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-orange-deep flex items-center justify-center text-white font-bold text-xl border-2 border-primary-200">
                  {TESTIMONIALS[current].name.charAt(0)}
                </div>
                <div>
                  <div className="font-heading font-bold text-navy">{TESTIMONIALS[current].name}</div>
                  <div className="text-sm text-warmGray-400">{TESTIMONIALS[current].role}</div>
                  <div className="text-xs text-warmGray-300">{TESTIMONIALS[current].school}</div>
                </div>
                <div className="ml-auto flex items-center gap-1">
                  {[...Array(TESTIMONIALS[current].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber fill-amber" />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border-2 border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? 'bg-primary scale-125 w-6 rounded-full' : 'bg-primary-200'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border-2 border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-200"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
