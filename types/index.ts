export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export interface Feature {
  id: string
  icon: string
  title: string
  description: string
  details?: string[]
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  school: string
  avatar?: string
  rating: number
}

export interface PricingPlan {
  id: string
  name: string
  description: string
  monthlyPrice: number
  annualPrice: number
  features: string[]
  notIncluded?: string[]
  highlighted?: boolean
  badge?: string
  icon: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  avatar?: string
  funFact: string
  social: {
    twitter?: string
    linkedin?: string
    github?: string
  }
}

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  category: string
  readTime: number
  author: string
  publishedAt: string
  image?: string
  slug: string
}

export interface Stat {
  value: string
  label: string
  suffix?: string
}

export interface Step {
  number: number
  title: string
  description: string
  icon: string
}

export interface ContactFormData {
  name: string
  email: string
  organization: string
  role: string
  message: string
}
