'use client'

import { UserPlus, Settings, Sparkles, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'
import { HOW_IT_WORKS_STEPS } from '@/lib/constants'
import SectionHeader from '@/components/shared/SectionHeader'
import { StaggerContainer, StaggerItem } from '@/components/animations/MotionWrapper'

const iconMap: Record<string, React.ElementType> = {
  UserPlus, Settings, Sparkles, TrendingUp,
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding bg-beige-50">
      <div className="container-custom">
        <SectionHeader
          badge="How It Works"
          title="Up and running in "
          highlight="minutes"
          subtitle="Four simple steps to transform how you teach. No technical expertise required—just bring your passion for education."
        />

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:block relative">
          {/* Connecting line */}
          <div className="absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-primary-100">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5, ease: 'easeInOut' }}
              className="h-full bg-gradient-orange origin-left"
            />
          </div>

          <StaggerContainer className="grid grid-cols-4 gap-6">
            {HOW_IT_WORKS_STEPS.map((step, index) => {
              const Icon = iconMap[step.icon] || Sparkles
              return (
                <StaggerItem key={step.number}>
                  <div className="text-center group">
                    {/* Circle */}
                    <div className="relative mb-6">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-16 h-16 mx-auto rounded-full bg-gradient-orange-deep flex items-center justify-center shadow-warm-lg relative z-10"
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </motion.div>
                      <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary-100 border-2 border-white flex items-center justify-center z-20">
                        <span className="text-xs font-bold text-primary">{step.number}</span>
                      </div>
                    </div>
                    <h3 className="font-heading font-bold text-navy mb-2">{step.title}</h3>
                    <p className="text-body-sm text-warmGray-400 leading-relaxed">{step.description}</p>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="md:hidden space-y-6">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const Icon = iconMap[step.icon] || Sparkles
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 items-start"
              >
                <div className="relative flex-shrink-0">
                  <div className="w-14 h-14 rounded-full bg-gradient-orange-deep flex items-center justify-center shadow-warm-md">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary-100 border-2 border-white flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">{step.number}</span>
                  </div>
                  {index < HOW_IT_WORKS_STEPS.length - 1 && (
                    <div className="absolute top-14 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-primary-200" />
                  )}
                </div>
                <div className="pt-2">
                  <h3 className="font-heading font-bold text-navy mb-1">{step.title}</h3>
                  <p className="text-body-sm text-warmGray-400">{step.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
