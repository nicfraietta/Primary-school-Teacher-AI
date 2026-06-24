'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, X, Zap, Sprout, Building2, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { PRICING_PLANS } from '@/lib/constants'
import SectionHeader from '@/components/shared/SectionHeader'
import Accordion from '@/components/ui/Accordion'
import MotionWrapper from '@/components/animations/MotionWrapper'
import { StaggerContainer, StaggerItem } from '@/components/animations/MotionWrapper'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.ElementType> = { Zap, Sprout, Building2 }

const faqItems = [
  {
    question: 'Can I try TeachAI for free?',
    answer: 'Yes! Our Free plan gives you 5 lesson plans, 3 assessments, and 50 Q&A queries per month—no credit card required. You can upgrade at any time.',
  },
  {
    question: 'Is there a discount for annual billing?',
    answer: 'Absolutely. Annual billing saves you 20% compared to monthly. Switch anytime in your account settings.',
  },
  {
    question: 'Do you offer discounts for schools?',
    answer: 'Yes, we have special pricing for Australian schools purchasing 10+ seats. Contact us at hello@teachai.app for a custom quote.',
  },
  {
    question: 'Is my students\' data safe?',
    answer: 'TeachAI is fully compliant with the Australian Privacy Act and state education department requirements. We never sell data, never use student data to train our models, and all data is encrypted at rest and in transit.',
  },
  {
    question: 'Can I cancel anytime?',
    answer: 'Yes, you can cancel your subscription at any time. You\'ll retain access until the end of your billing period, with no questions asked.',
  },
  {
    question: 'What LMS integrations do you support?',
    answer: 'School plans include integrations with Google Classroom, Compass, and Seesaw. More integrations are added regularly.',
  },
]

export default function PricingPage() {
  const [annual, setAnnual] = useState(false)

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-warm">
        <div className="container-custom">
          <SectionHeader
            badge="Pricing"
            title="Simple, transparent "
            highlight="pricing"
            subtitle="Start free. Upgrade when you're ready. No hidden fees, no surprise charges."
          />

          {/* Toggle */}
          <MotionWrapper delay={0.3}>
            <div className="flex items-center justify-center gap-4 mb-12">
              <span className={cn('text-sm font-medium', !annual ? 'text-navy' : 'text-warmGray-300')}>Monthly</span>
              <button
                onClick={() => setAnnual(!annual)}
                className={cn(
                  'relative w-14 h-7 rounded-full transition-colors duration-300',
                  annual ? 'bg-primary' : 'bg-warmGray-200'
                )}
              >
                <motion.div
                  animate={{ x: annual ? 28 : 4 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-warm-sm"
                />
              </button>
              <span className={cn('text-sm font-medium', annual ? 'text-navy' : 'text-warmGray-300')}>
                Annual
                <span className="ml-2 badge-orange">Save 20%</span>
              </span>
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-20 -mt-8">
        <div className="container-custom">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PRICING_PLANS.map((plan) => {
              const Icon = iconMap[plan.icon] || Zap
              const price = annual ? plan.annualPrice : plan.monthlyPrice
              return (
                <StaggerItem key={plan.id}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className={cn(
                      'relative rounded-3xl p-8 h-full flex flex-col transition-all duration-300',
                      plan.highlighted
                        ? 'bg-gradient-orange-deep text-white shadow-glow-lg border-2 border-primary-400 scale-105'
                        : 'bg-white border-2 border-beige-300 shadow-warm-lg hover:border-primary-200'
                    )}
                  >
                    {plan.badge && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-amber text-white text-xs font-bold shadow-warm-sm">
                        {plan.badge}
                      </div>
                    )}

                    <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center mb-4', plan.highlighted ? 'bg-white/20' : 'bg-primary-100')}>
                      <Icon className={cn('w-6 h-6', plan.highlighted ? 'text-white' : 'text-primary')} />
                    </div>

                    <h3 className={cn('font-heading font-bold text-xl mb-1', plan.highlighted ? 'text-white' : 'text-navy')}>
                      {plan.name}
                    </h3>
                    <p className={cn('text-sm mb-6 leading-relaxed', plan.highlighted ? 'text-primary-100' : 'text-warmGray-400')}>
                      {plan.description}
                    </p>

                    <div className="mb-6">
                      <div className="flex items-end gap-1">
                        <span className={cn('text-5xl font-bold font-heading', plan.highlighted ? 'text-white' : 'text-navy')}>
                          ${price}
                        </span>
                        <span className={cn('text-sm pb-2', plan.highlighted ? 'text-primary-100' : 'text-warmGray-300')}>
                          {price === 0 ? 'forever' : '/mo'}
                        </span>
                      </div>
                      {annual && price > 0 && (
                        <p className={cn('text-xs mt-1', plan.highlighted ? 'text-primary-100' : 'text-warmGray-300')}>
                          Billed annually (${price * 12}/yr)
                        </p>
                      )}
                    </div>

                    <ul className="space-y-3 flex-1 mb-8">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm">
                          <Check className={cn('w-4 h-4 flex-shrink-0 mt-0.5', plan.highlighted ? 'text-white' : 'text-primary')} />
                          <span className={plan.highlighted ? 'text-primary-50' : 'text-warmGray-400'}>{f}</span>
                        </li>
                      ))}
                      {plan.notIncluded?.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm opacity-40">
                          <X className="w-4 h-4 flex-shrink-0 mt-0.5 text-warmGray-300" />
                          <span className="text-warmGray-300 line-through">{f}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className={cn(
                        'flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl font-semibold text-sm transition-all duration-200',
                        plan.highlighted
                          ? 'bg-white text-primary hover:bg-cream'
                          : 'bg-gradient-orange-deep text-white hover:shadow-glow'
                      )}
                    >
                      {plan.monthlyPrice === 0 ? 'Get Started Free' : `Start ${plan.name}`}
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-beige">
        <div className="container-custom max-w-3xl">
          <SectionHeader
            badge="FAQ"
            title="Common "
            highlight="questions"
            subtitle="Everything you need to know before getting started."
          />
          <Accordion items={faqItems} />
        </div>
      </section>
    </div>
  )
}
