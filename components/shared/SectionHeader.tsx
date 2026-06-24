import { cn } from '@/lib/utils'
import MotionWrapper from '@/components/animations/MotionWrapper'

interface SectionHeaderProps {
  badge?: string
  title: string
  highlight?: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export default function SectionHeader({
  badge,
  title,
  highlight,
  subtitle,
  centered = true,
  className,
}: SectionHeaderProps) {
  const titleParts = highlight ? title.split(highlight) : [title]

  return (
    <div className={cn(centered ? 'text-center' : 'text-left', 'mb-12 md:mb-16', className)}>
      {badge && (
        <MotionWrapper delay={0}>
          <span className="badge-orange mb-4 inline-block">{badge}</span>
        </MotionWrapper>
      )}
      <MotionWrapper delay={0.1}>
        <h2 className="font-heading text-display-sm md:text-display-md font-bold text-navy leading-tight mb-4">
          {highlight ? (
            <>
              {titleParts[0]}
              <span className="gradient-text">{highlight}</span>
              {titleParts[1]}
            </>
          ) : (
            title
          )}
        </h2>
      </MotionWrapper>
      {subtitle && (
        <MotionWrapper delay={0.2}>
          <p className="text-body-lg text-warmGray-400 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </MotionWrapper>
      )}
      <MotionWrapper delay={0.15}>
        <div className={cn('mt-4 h-1 w-16 rounded-full bg-gradient-orange', centered ? 'mx-auto' : '')} />
      </MotionWrapper>
    </div>
  )
}
