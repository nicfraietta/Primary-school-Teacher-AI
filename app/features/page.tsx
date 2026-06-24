import type { Metadata } from 'next'
import Link from 'next/link'
import {
  BookOpen, ClipboardCheck, Map, MessageCircle, BarChart3, GraduationCap,
  Check, ChevronRight,
} from 'lucide-react'
import { FEATURES } from '@/lib/constants'
import SectionHeader from '@/components/shared/SectionHeader'
import MotionWrapper from '@/components/animations/MotionWrapper'
import { StaggerContainer, StaggerItem } from '@/components/animations/MotionWrapper'

export const metadata: Metadata = {
  title: 'Features — Powerful Tools for Modern Educators',
  description: 'Discover TeachAI\'s comprehensive suite of AI-powered tools: lesson plan generator, student assessment AI, personalized learning paths, and more.',
}

const iconMap: Record<string, React.ElementType> = {
  BookOpen, ClipboardCheck, Map, MessageCircle, BarChart3, GraduationCap,
}

const comparisonFeatures = [
  { feature: 'Lesson Plans', free: '5/month', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Assessments', free: '3/month', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Q&A Assistant', free: '50 queries', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Learning Paths', free: false, pro: true, enterprise: true },
  { feature: 'Analytics Dashboard', free: false, pro: true, enterprise: true },
  { feature: 'Curriculum Alignment', free: false, pro: true, enterprise: true },
  { feature: 'Team Collaboration', free: false, pro: '3 users', enterprise: 'Unlimited' },
  { feature: 'LMS Integration', free: false, pro: false, enterprise: true },
  { feature: 'SSO & Admin Controls', free: false, pro: false, enterprise: true },
  { feature: 'Priority Support', free: false, pro: true, enterprise: true },
  { feature: 'Dedicated Success Manager', free: false, pro: false, enterprise: true },
]

export default function FeaturesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-warm">
        <div className="container-custom">
          <div className="flex items-center gap-2 text-sm text-warmGray-300 mb-8">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-warmGray">Features</span>
          </div>
          <SectionHeader
            badge="Features"
            title="Powerful Features for "
            highlight="Modern Educators"
            subtitle="A comprehensive toolset built on educational research and teacher feedback. Every feature is designed to save you time and amplify your impact."
          />
        </div>
      </section>

      {/* Feature deep-dives */}
      <section className="section-padding bg-white">
        <div className="container-custom space-y-24">
          {FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.icon] || BookOpen
            const isEven = index % 2 === 0
            return (
              <MotionWrapper key={feature.id} direction={isEven ? 'right' : 'left'}>
                <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
                  {/* Illustration */}
                  <div className="flex-1">
                    <div className="rounded-3xl bg-gradient-warm p-12 flex items-center justify-center shadow-warm-lg min-h-[280px]">
                      <div className="text-center space-y-4">
                        <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-orange-deep flex items-center justify-center shadow-glow">
                          <Icon className="w-12 h-12 text-white" />
                        </div>
                        <div className="space-y-2">
                          <div className="h-3 bg-primary-100 rounded-full w-48 mx-auto" />
                          <div className="h-2.5 bg-beige-300 rounded-full w-36 mx-auto" />
                          <div className="h-2.5 bg-beige-300 rounded-full w-44 mx-auto" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-6">
                    <span className="badge-orange">Feature {String(index + 1).padStart(2, '0')}</span>
                    <h2 className="font-heading text-display-sm font-bold text-navy">{feature.title}</h2>
                    <p className="text-body-lg text-warmGray-400 leading-relaxed">{feature.description}</p>
                    {feature.details && (
                      <ul className="space-y-3">
                        {feature.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <Check className="w-3 h-3 text-primary" />
                            </div>
                            <span className="text-warmGray-400">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link href="/contact" className="btn-primary inline-flex">
                      Try {feature.title} <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </MotionWrapper>
            )
          })}
        </div>
      </section>

      {/* Comparison table */}
      <section className="section-padding bg-beige">
        <div className="container-custom">
          <SectionHeader
            badge="Compare Plans"
            title="Find the right "
            highlight="plan for you"
            subtitle="All plans include core AI features. Upgrade for unlimited access and advanced tools."
          />

          <MotionWrapper>
            <div className="overflow-x-auto rounded-3xl shadow-warm-xl border border-beige-300">
              <table className="w-full bg-white">
                <thead>
                  <tr className="border-b border-beige-300">
                    <th className="text-left p-6 text-navy font-heading font-bold">Feature</th>
                    {['Free', 'Pro', 'Enterprise'].map((plan) => (
                      <th key={plan} className={`p-6 text-center font-heading font-bold ${plan === 'Pro' ? 'text-primary bg-primary-50' : 'text-navy'}`}>
                        {plan}
                        {plan === 'Pro' && <span className="ml-2 badge-orange text-xs">Popular</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((row, i) => (
                    <tr key={row.feature} className={`border-b border-beige-200 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-beige-50'}`}>
                      <td className="p-5 text-warmGray font-medium">{row.feature}</td>
                      {[row.free, row.pro, row.enterprise].map((val, j) => (
                        <td key={j} className={`p-5 text-center ${j === 1 ? 'bg-primary-50/50' : ''}`}>
                          {val === true ? (
                            <Check className="w-5 h-5 text-primary mx-auto" />
                          ) : val === false ? (
                            <span className="text-warmGray-200">—</span>
                          ) : (
                            <span className="text-sm text-warmGray-400">{val}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </MotionWrapper>

          <div className="text-center mt-8">
            <Link href="/pricing" className="btn-primary">
              View Full Pricing <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
