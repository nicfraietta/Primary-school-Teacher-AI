import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import Features from '@/components/home/Features'
import HowItWorks from '@/components/home/HowItWorks'
import Testimonials from '@/components/home/Testimonials'
import Statistics from '@/components/home/Statistics'
import CTASection from '@/components/home/CTASection'

export const metadata: Metadata = {
  title: 'TeachAI — AI Teaching Assistant for Primary School Educators',
  description:
    'Built for primary school teachers: AI-powered lesson plans, phonics support, behaviour tracking, and parent communication tools. Trusted by 10,000+ primary educators.',
}

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <Statistics />
      <Testimonials />
      <CTASection />
    </>
  )
}
