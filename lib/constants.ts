import type { NavItem, Feature, Testimonial, PricingPlan, Stat, Step, BlogPost } from '@/types'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '/features' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Resources', href: '/resources' },
  { label: 'About', href: '/about' },
]

export const FEATURES: Feature[] = [
  {
    id: 'lesson-plans',
    icon: 'BookOpen',
    title: 'Primary Lesson Planner',
    description: 'Generate engaging Foundation–Year 6 lesson plans in minutes, aligned to your curriculum and tailored to your class\'s needs.',
    details: [
      'Foundation to Year 6 curriculum alignment',
      'Cross-KLA integration suggestions',
      'Differentiation for mixed-ability classes',
      'Export to PDF, Word, or Google Docs',
    ],
  },
  {
    id: 'assessment',
    icon: 'ClipboardCheck',
    title: 'Student Assessment Tools',
    description: 'Create age-appropriate assessments, rubrics, and anecdotal records that capture every child\'s learning journey.',
    details: [
      'Observation checklists and anecdotal notes',
      'Reading and writing level trackers',
      'Differentiated task design',
      'Report comment generator',
    ],
  },
  {
    id: 'learning-paths',
    icon: 'Map',
    title: 'Personalised Learning Paths',
    description: 'Identify where each child is at and scaffold their next steps — whether they\'re learning to read or extending beyond year level.',
    details: [
      'Individual student progress tracking',
      'Phonics and literacy stage mapping',
      'Numeracy skill-building sequences',
      'Parent-friendly progress summaries',
    ],
  },
  {
    id: 'qa-assistant',
    icon: 'MessageCircle',
    title: 'Parent Communication Helper',
    description: 'Draft newsletters, parent emails, and report comments quickly — with the right tone for your school community.',
    details: [
      'Newsletter and update templates',
      'Sensitive conversation guidance',
      'Report comment builder',
      'Multilingual communication support',
    ],
  },
  {
    id: 'analytics',
    icon: 'BarChart3',
    title: 'Class Progress Dashboard',
    description: 'See at a glance who needs support and who\'s ready to be extended, with visual dashboards built for busy primary teachers.',
    details: [
      'Whole-class and individual snapshots',
      'Early intervention alerts',
      'Literacy and numeracy benchmarks',
      'Exportable reports for parents & admin',
    ],
  },
  {
    id: 'curriculum',
    icon: 'GraduationCap',
    title: 'Curriculum Planning Tools',
    description: 'Map your term and year programs to your national or state curriculum with confidence — in a fraction of the time.',
    details: [
      'Australian Curriculum v9 alignment',
      'Scope and sequence builder',
      'Cross-curriculum priority integration',
      'Unit of work templates',
    ],
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "TeachAI has completely changed my Sunday evenings. Lesson planning used to eat up three hours — now I'm done in twenty minutes and the plans are better quality than what I was making before.",
    name: 'Sarah Mitchell',
    role: 'Year 3 Teacher',
    school: 'Greenfield Primary School, Melbourne VIC',
    rating: 5,
  },
  {
    id: '2',
    quote: "The personalised learning paths have been a lifesaver for my mixed-ability class. I have kids ranging from pre-readers to chapter book readers and TeachAI helps me plan for all of them without burning out.",
    name: 'James Rodriguez',
    role: 'Year 1/2 Teacher',
    school: 'Riverside Primary School, Brisbane QLD',
    rating: 5,
  },
  {
    id: '3',
    quote: "I was sceptical at first, but the report comment tool alone is worth it. Writing 28 individualised reports used to take me two weeks of evenings. Last semester I was done in three days.",
    name: 'Priya Sharma',
    role: 'Year 5 Teacher',
    school: 'Bayside Public School, Sydney NSW',
    rating: 5,
  },
  {
    id: '4',
    quote: "As an AP, I rolled TeachAI out across our whole K–6 staff. Our curriculum documentation is now consistent, our planning meetings are shorter, and teachers are less stressed. It's been a genuine win.",
    name: 'Michael Chen',
    role: 'Assistant Principal',
    school: 'Hillside Primary School, Adelaide SA',
    rating: 5,
  },
]

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    description: 'Perfect for exploring TeachAI and getting started',
    monthlyPrice: 0,
    annualPrice: 0,
    icon: 'Sprout',
    features: [
      '5 lesson plans per month',
      '3 assessments per month',
      'Basic Q&A assistant (50 queries/mo)',
      'Standard templates',
      'Community support',
      'PDF export',
    ],
    notIncluded: [
      'Personalized learning paths',
      'Progress analytics',
      'Curriculum alignment',
      'Priority support',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For dedicated educators who want to transform their teaching',
    monthlyPrice: 19,
    annualPrice: 15,
    icon: 'Zap',
    features: [
      'Unlimited lesson plans',
      'Unlimited assessments',
      'Unlimited Q&A assistant',
      'Personalized learning paths',
      'Progress analytics dashboard',
      'Curriculum alignment tools',
      'All export formats',
      'Email & chat support',
      'Collaboration with 3 colleagues',
    ],
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For schools and principals ready for school-wide impact',
    monthlyPrice: 49,
    annualPrice: 39,
    icon: 'Building2',
    features: [
      'Everything in Pro',
      'Unlimited team collaboration',
      'District-wide curriculum mapping',
      'Advanced analytics & reporting',
      'LMS integrations (Google Classroom, Compass)',
      'School admin controls',
      'Dedicated success manager',
      'Custom AI model training',
      'SLA & compliance support',
    ],
  },
]

export const STATS: Stat[] = [
  { value: '50000', label: 'Lessons Created', suffix: '+' },
  { value: '10000', label: 'Primary Teachers', suffix: '+' },
  { value: '98', label: 'Satisfaction Rate', suffix: '%' },
  { value: '500', label: 'Primary Schools', suffix: '+' },
]

export const HOW_IT_WORKS_STEPS: Step[] = [
  {
    number: 1,
    title: 'Sign Up Free',
    description: 'Create your account in 60 seconds. No credit card required. Start with our generous free tier.',
    icon: 'UserPlus',
  },
  {
    number: 2,
    title: 'Set Up Your Class',
    description: 'Tell us your year level, curriculum (e.g. Australian Curriculum), and the needs of your class for tailored results.',
    icon: 'Settings',
  },
  {
    number: 3,
    title: 'Plan & Create',
    description: 'Generate lesson plans, assessments, report comments, and parent communications in seconds.',
    icon: 'Sparkles',
  },
  {
    number: 4,
    title: 'Reclaim Your Time',
    description: 'Save hours every week on admin and planning — and spend that time where it counts: with your students.',
    icon: 'TrendingUp',
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'How AI is Reshaping Differentiated Instruction in 2024',
    excerpt: 'Discover how modern AI tools are making truly personalized learning scalable for every classroom, not just well-resourced schools.',
    category: 'pedagogy',
    readTime: 7,
    author: 'Dr. Emma Foster',
    publishedAt: '2024-01-15',
    slug: 'ai-differentiated-instruction-2024',
  },
  {
    id: '2',
    title: '5 Ways to Use AI for More Equitable Student Assessment',
    excerpt: 'Assessment bias is real. Here\'s how thoughtfully designed AI tools can help you build fairer, more comprehensive evaluation systems.',
    category: 'assessment',
    readTime: 5,
    author: 'Marcus Williams',
    publishedAt: '2024-01-08',
    slug: 'ai-equitable-assessment',
  },
  {
    id: '3',
    title: 'From Skeptic to Convert: One Teacher\'s AI Journey',
    excerpt: 'Sarah Mitchell, 5th grade teacher, shares her honest journey from AI skeptic to passionate advocate—and the results she\'s seen.',
    category: 'teacher-stories',
    readTime: 6,
    author: 'Sarah Mitchell',
    publishedAt: '2024-01-02',
    slug: 'teacher-ai-journey',
  },
  {
    id: '4',
    title: 'Curriculum Alignment Made Simple: A Step-by-Step Guide',
    excerpt: 'Stop spending weekends manually checking standards alignment. Here\'s how to use AI to do it faster, better, and with more confidence.',
    category: 'curriculum',
    readTime: 8,
    author: 'Dr. Priya Sharma',
    publishedAt: '2023-12-20',
    slug: 'curriculum-alignment-guide',
  },
  {
    id: '5',
    title: 'The Research Behind Personalized Learning Paths',
    excerpt: 'What does the science actually say about adaptive learning? We review the latest research and how TeachAI puts it into practice.',
    category: 'research',
    readTime: 10,
    author: 'James Rodriguez',
    publishedAt: '2023-12-12',
    slug: 'personalized-learning-research',
  },
  {
    id: '6',
    title: 'Getting Started with TeachAI: A 10-Minute Onboarding Guide',
    excerpt: 'New to TeachAI? This quick-start guide walks you through your first lesson plan, assessment, and learning path in under 10 minutes.',
    category: 'tutorials',
    readTime: 4,
    author: 'TeachAI Team',
    publishedAt: '2023-12-05',
    slug: 'getting-started-guide',
  },
]

export const BLOG_CATEGORIES = [
  { id: 'all', label: 'All Posts' },
  { id: 'pedagogy', label: 'Pedagogy' },
  { id: 'assessment', label: 'Assessment' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'teacher-stories', label: 'Teacher Stories' },
  { id: 'research', label: 'Research' },
  { id: 'tutorials', label: 'Tutorials' },
]
