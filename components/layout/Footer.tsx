'use client'

import Link from 'next/link'
import { GraduationCap, Twitter, Linkedin, Youtube, Instagram, Heart } from 'lucide-react'

const footerLinks = {
  product: [
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'How It Works', href: '/how-it-works' },
    { label: 'Changelog', href: '#' },
    { label: 'Roadmap', href: '#' },
  ],
  resources: [
    { label: 'Blog & Resources', href: '/resources' },
    { label: 'Teaching Templates', href: '#' },
    { label: 'Video Tutorials', href: '#' },
    { label: 'Community Forum', href: '#' },
    { label: 'API Docs', href: '#' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Contact', href: '/contact' },
    { label: 'Partners', href: '#' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'FERPA Compliance', href: '#' },
    { label: 'Accessibility', href: '#' },
  ],
}

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Instagram, href: '#', label: 'Instagram' },
]

export default function Footer() {
  return (
    <footer className="relative bg-navy text-cream-300 overflow-hidden">
      {/* Wave separator */}
      <div className="absolute top-0 left-0 right-0 -translate-y-full">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 80L48 69.3C96 58.7 192 37.3 288 32C384 26.7 480 37.3 576 42.7C672 48 768 48 864 42.7C960 37.3 1056 26.7 1152 32C1248 37.3 1344 58.7 1392 69.3L1440 80V80H1392C1344 80 1248 80 1152 80C1056 80 960 80 864 80C768 80 672 80 576 80C480 80 384 80 288 80C192 80 96 80 48 80H0V80Z"
            fill="#1E3A5F"
          />
        </svg>
      </div>

      <div className="container-custom pt-16 pb-8">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 pb-12 border-b border-navy-400">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-orange-deep flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-xl text-white">
                Teach<span className="text-primary-300">AI</span>
              </span>
            </Link>
            <p className="text-sm text-navy-200 leading-relaxed mb-6">
              Empowering educators with intelligent, compassionate AI support. Making great teaching accessible to every classroom.
            </p>

            {/* Newsletter */}
            <div>
              <p className="text-sm font-semibold text-white mb-2">Stay in the loop</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-3 py-2 text-sm bg-navy-600 border border-navy-400 rounded-lg text-white placeholder:text-navy-300 focus:outline-none focus:border-primary-400"
                />
                <button type="submit" className="px-4 py-2 text-sm font-semibold bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors">
                  Subscribe
                </button>
              </form>
              <p className="text-xs text-navy-300 mt-1">No spam, unsubscribe anytime.</p>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cream-400 mb-4">
                {section}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-navy-200 hover:text-primary-300 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-navy-300 flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-primary-400 fill-primary-400" /> for educators everywhere
          </p>
          <p className="text-sm text-navy-300">
            © {new Date().getFullYear()} TeachAI. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="w-8 h-8 rounded-lg bg-navy-600 flex items-center justify-center text-navy-200 hover:bg-primary hover:text-white transition-all duration-200"
              >
                <Icon className="w-4 h-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
