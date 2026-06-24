import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import HowItWorks from '@/components/home/HowItWorks'
import CTASection from '@/components/home/CTASection'
import SectionHeader from '@/components/shared/SectionHeader'

export const metadata: Metadata = {
  title: 'How It Works — From Sign Up to Transformation',
  description: 'Learn how TeachAI works in four simple steps. Get started free, set your preferences, and transform your teaching.',
}

export default function HowItWorksPage() {
  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-warm">
        <div className="container-custom text-center">
          <SectionHeader
            badge="How It Works"
            title="From sign-up to "
            highlight="transformed teaching"
            subtitle="Four steps. Sixty seconds. That's all it takes to get started with TeachAI."
          />
          <Link href="/contact" className="btn-primary inline-flex">
            Get Started Free <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
      <HowItWorks />
      <CTASection />
    </div>
  )
}
