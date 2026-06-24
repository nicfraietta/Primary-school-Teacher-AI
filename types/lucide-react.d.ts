declare module 'lucide-react' {
  import { ComponentType, SVGProps } from 'react'

  export interface LucideProps extends SVGProps<SVGSVGElement> {
    size?: number | string
    absoluteStrokeWidth?: boolean
  }

  export type LucideIcon = ComponentType<LucideProps>

  export const ArrowRight: LucideIcon
  export const ArrowUp: LucideIcon
  export const BarChart3: LucideIcon
  export const BookOpen: LucideIcon
  export const Building2: LucideIcon
  export const ChevronDown: LucideIcon
  export const ChevronLeft: LucideIcon
  export const ChevronRight: LucideIcon
  export const ClipboardCheck: LucideIcon
  export const Clock: LucideIcon
  export const Cookie: LucideIcon
  export const Check: LucideIcon
  export const CheckCircle: LucideIcon
  export const GraduationCap: LucideIcon
  export const Heart: LucideIcon
  export const Instagram: LucideIcon
  export const Lightbulb: LucideIcon
  export const Linkedin: LucideIcon
  export const Loader2: LucideIcon
  export const Mail: LucideIcon
  export const Map: LucideIcon
  export const MapPin: LucideIcon
  export const Menu: LucideIcon
  export const MessageCircle: LucideIcon
  export const Phone: LucideIcon
  export const Play: LucideIcon
  export const Quote: LucideIcon
  export const Search: LucideIcon
  export const Send: LucideIcon
  export const Settings: LucideIcon
  export const Shield: LucideIcon
  export const Sparkles: LucideIcon
  export const Sprout: LucideIcon
  export const Star: LucideIcon
  export const TrendingUp: LucideIcon
  export const Twitter: LucideIcon
  export const User: LucideIcon
  export const UserPlus: LucideIcon
  export const Users: LucideIcon
  export const X: LucideIcon
  export const Youtube: LucideIcon
  export const Zap: LucideIcon
}
