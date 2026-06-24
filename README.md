# TeachAI

A comprehensive, production-ready Teacher AI website built with Next.js 14.

## Tech Stack

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom warm orange theme
- **Framer Motion** for animations
- **Lucide React** for icons

## Quick Start

```bash
cd teachai
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage (Hero, Features, How It Works, Stats, Testimonials, CTA) |
| `/features` | Feature deep-dives + comparison table |
| `/pricing` | 3-tier pricing with annual/monthly toggle + FAQ |
| `/how-it-works` | Extended how-it-works page |
| `/about` | Founder story, team, values, timeline |
| `/contact` | Contact form + demo booking |
| `/resources` | Blog with search + category filters |

## Project Structure

```
app/               # Next.js App Router pages
components/
  animations/      # MotionWrapper, StaggerContainer, StaggerItem
  home/            # Hero, Features, HowItWorks, Testimonials, Statistics, CTASection
  layout/          # Navbar (sticky glassmorphism), Footer
  shared/          # ChatWidget, CookieConsent, ScrollToTop, SectionHeader
  ui/              # AnimatedCounter, Accordion
hooks/             # useScrollPosition, useInView
lib/               # constants.ts (all data), utils.ts
types/             # TypeScript interfaces
```

## Key Features

- Warm orange color palette (#FF6B35 primary)
- Glassmorphism navbar with scroll shadow
- Animated hero with floating elements
- Scroll-triggered animations throughout
- Live chat widget with simulated AI responses
- Cookie consent banner
- Fully responsive (mobile → 1440px+)
- WCAG 2.1 AA accessible
- TypeScript + ESLint clean

## Commands

```bash
npm run dev      # Development server
npm run build    # Production build
npm run lint     # ESLint check
npm run format   # Prettier format
```
