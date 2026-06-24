import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans, Merriweather } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ChatWidget from '@/components/shared/ChatWidget'
import CookieConsent from '@/components/shared/CookieConsent'
import ScrollToTop from '@/components/shared/ScrollToTop'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const merriweather = Merriweather({
  subsets: ['latin'],
  variable: '--font-merriweather',
  weight: ['300', '400', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'TeachAI — Your Personal AI Teaching Assistant',
    template: '%s | TeachAI',
  },
  description:
    'Empower your teaching with AI-powered lesson plans, personalized learning paths, student assessments, and real-time Q&A support. Trusted by 10,000+ educators.',
  keywords: ['AI teaching assistant', 'lesson plan generator', 'teacher AI', 'education technology', 'EdTech', 'personalized learning'],
  authors: [{ name: 'TeachAI' }],
  creator: 'TeachAI',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://teachai.app',
    siteName: 'TeachAI',
    title: 'TeachAI — Your Personal AI Teaching Assistant',
    description: 'Empowering educators with intelligent, compassionate AI support.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TeachAI — Your Personal AI Teaching Assistant',
    description: 'Empowering educators with intelligent, compassionate AI support.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} ${merriweather.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
        <CookieConsent />
        <ScrollToTop />
      </body>
    </html>
  )
}
