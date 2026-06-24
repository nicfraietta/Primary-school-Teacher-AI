'use client'

import { STATS } from '@/lib/constants'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import MotionWrapper from '@/components/animations/MotionWrapper'

export default function Statistics() {
  return (
    <section className="py-20 bg-gradient-orange-deep relative overflow-hidden">
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, index) => (
            <MotionWrapper key={stat.label} delay={index * 0.1} className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-2">
                <AnimatedCounter
                  target={parseInt(stat.value)}
                  suffix={stat.suffix}
                />
              </div>
              <div className="text-primary-100 font-medium text-sm md:text-base">{stat.label}</div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
