'use client'

import {
  BookOpen, ClipboardCheck, Map, MessageCircle, BarChart3, GraduationCap,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { FEATURES } from '@/lib/constants'
import SectionHeader from '@/components/shared/SectionHeader'
import { StaggerContainer, StaggerItem } from '@/components/animations/MotionWrapper'

const iconMap: Record<string, React.ElementType> = {
  BookOpen, ClipboardCheck, Map, MessageCircle, BarChart3, GraduationCap,
}

const gradients = [
  'from-primary-500 to-amber-500',
  'from-navy-400 to-primary-500',
  'from-amber-500 to-coral',
  'from-primary-600 to-primary-400',
  'from-sage to-navy-400',
  'from-primary-400 to-amber-400',
]

export default function Features() {
  return (
    <section id="features" className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeader
          badge="Features"
          title="Everything you need to "
          highlight="teach brilliantly"
          subtitle="Six powerful AI tools built specifically for primary school teachers. Each one saves time, reduces stress, and helps you do your best work with K–6 students."
        />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.icon] || BookOpen
            return (
              <StaggerItem key={feature.id}>
                <motion.div
                  whileHover={{ y: -6, boxShadow: '0 20px 40px -12px rgba(255, 107, 53, 0.2)' }}
                  className="group p-7 rounded-3xl bg-beige border border-beige-300 transition-all duration-300 hover:border-primary-200 cursor-pointer h-full"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradients[index]} flex items-center justify-center mb-5 shadow-warm-md group-hover:shadow-glow transition-shadow duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-heading font-bold text-heading-md text-navy mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-body-sm text-warmGray-400 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="mt-4 h-0.5 w-0 group-hover:w-16 bg-gradient-orange rounded-full transition-all duration-300" />
                </motion.div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
