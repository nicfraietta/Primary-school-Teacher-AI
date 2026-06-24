import type { Metadata } from 'next'
import { Heart, Lightbulb, Shield, Users } from 'lucide-react'
import SectionHeader from '@/components/shared/SectionHeader'
import MotionWrapper from '@/components/animations/MotionWrapper'
import { StaggerContainer, StaggerItem } from '@/components/animations/MotionWrapper'

export const metadata: Metadata = {
  title: 'About — Our Story & Mission',
  description: 'Learn about TeachAI\'s mission to empower educators with intelligent, compassionate AI support.',
}

const milestones = [
  { year: '2021', title: 'The Idea', description: 'Two former teachers frustrated by paperwork decide there must be a better way.' },
  { year: '2022', title: 'First Prototype', description: 'After 18 months of research and 200+ teacher interviews, TeachAI v1 launches in beta.' },
  { year: '2023', title: 'Rapid Growth', description: 'TeachAI reaches 1,000 educators in 50 schools. Series A funding secured.' },
  { year: '2024', title: 'Scale & Impact', description: '10,000+ teachers, 500+ schools, and 50,000+ lessons created. Just getting started.' },
]

const values = [
  { icon: Heart, title: 'Teacher-First', description: 'Every feature is designed around real teacher needs, validated by classroom practitioners, not just technologists.' },
  { icon: Lightbulb, title: 'Pedagogically Sound', description: 'AI that understands learning science, not just content. We\'re built on decades of educational research.' },
  { icon: Shield, title: 'Trustworthy & Safe', description: 'Australian Privacy Act-compliant, privacy-first, transparent about what AI can and cannot do in education.' },
  { icon: Users, title: 'Equitable Access', description: 'Great teaching tools shouldn\'t be reserved for well-resourced schools. We price for accessibility.' },
]

const team = [
  { name: 'Emma Foster, PhD', role: 'CEO & Co-founder', bio: 'Former Year 4 teacher and learning scientist. 12 years in Australian primary education.', funFact: 'Still volunteers as a reading tutor on weekends.' },
  { name: 'Marcus Williams', role: 'CTO & Co-founder', bio: 'Former teacher turned engineer. Built EdTech products at Google for Education before TeachAI.', funFact: 'Can solve a Rubik\'s cube in under 2 minutes.' },
  { name: 'Dr. Priya Sharma', role: 'Head of Pedagogy', bio: 'Curriculum specialist with a PhD in learning science from the University of Melbourne. Helped develop Australian Curriculum resources for ACARA.', funFact: 'Has visited classrooms in 22 countries.' },
  { name: 'James Rodriguez', role: 'Head of Product', bio: 'Former Year 5/6 teacher who fell in love with product design after building tools for his own classroom.', funFact: 'Coaches junior AFL on weekends.' },
]

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Founder quote hero */}
      <section className="py-24 bg-gradient-warm overflow-hidden">
        <div className="container-custom max-w-4xl mx-auto text-center">
          <MotionWrapper>
            <div className="w-20 h-1 bg-gradient-orange rounded-full mx-auto mb-8" />
          </MotionWrapper>
          <MotionWrapper delay={0.1}>
            <blockquote className="font-serif text-2xl md:text-3xl text-navy leading-relaxed mb-8 italic">
              "We built TeachAI because we believe every teacher deserves a brilliant, tireless assistant—
              one that handles the paperwork so educators can focus on what only humans can do:
              inspire, connect, and transform lives."
            </blockquote>
          </MotionWrapper>
          <MotionWrapper delay={0.2}>
            <cite className="not-italic font-heading font-bold text-primary">
              Emma Foster, PhD — CEO & Co-founder
            </cite>
          </MotionWrapper>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <SectionHeader badge="Our Story" title="Why we " highlight="built this" centered={false} />
          <MotionWrapper>
            <div className="prose prose-lg max-w-none space-y-4 text-warmGray-400 leading-relaxed">
              <p>
                TeachAI was born in a 7th-grade classroom in Austin, Texas. Our co-founder Emma was spending
                4–6 hours every Sunday planning the week ahead—writing lesson plans, creating assessments,
                and trying to differentiate for 28 students with wildly different needs. She loved teaching
                but was burning out from the administrative load.
              </p>
              <p>
                She partnered with Marcus, a former teacher turned engineer, and together they interviewed
                over 200 educators to understand the real friction points in teaching. The answer was
                consistent: teachers don't lack passion or skill—they lack time and support.
              </p>
              <p>
                Two years of research, prototyping, and iteration later, TeachAI launched as a tool that
                genuinely understands pedagogy. Not just a text generator, but an AI partner that knows
                the difference between a formative and summative assessment, that understands Bloom's
                taxonomy, and that can adapt content for different learning levels.
              </p>
              <p>
                Today we serve 10,000+ educators across 500+ schools. But our mission hasn't changed:
                give every teacher the brilliant assistant they deserve.
              </p>
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-beige">
        <div className="container-custom max-w-3xl">
          <SectionHeader badge="Milestones" title="Our " highlight="journey" />
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary-200" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <MotionWrapper key={m.year} delay={i * 0.1} direction="right">
                  <div className="flex gap-6 items-start">
                    <div className="w-16 h-16 rounded-full bg-gradient-orange-deep flex items-center justify-center text-white font-bold text-sm flex-shrink-0 relative z-10">
                      {m.year}
                    </div>
                    <div className="pt-3">
                      <h3 className="font-heading font-bold text-navy mb-1">{m.title}</h3>
                      <p className="text-warmGray-400">{m.description}</p>
                    </div>
                  </div>
                </MotionWrapper>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader badge="Our Values" title="What we " highlight="believe in" />
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div className="text-center p-6 rounded-3xl bg-beige hover:bg-primary-50 transition-colors duration-300 group">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-orange-deep flex items-center justify-center mb-4 group-hover:shadow-glow transition-shadow duration-300">
                    <v.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-heading font-bold text-navy mb-2">{v.title}</h3>
                  <p className="text-sm text-warmGray-400 leading-relaxed">{v.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-beige">
        <div className="container-custom">
          <SectionHeader badge="The Team" title="Meet the people " highlight="behind TeachAI" />
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <StaggerItem key={member.name}>
                <div className="group relative bg-white rounded-3xl p-6 shadow-warm-md hover:shadow-warm-xl transition-all duration-300 overflow-hidden">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-orange-deep flex items-center justify-center text-white font-bold text-xl mb-4">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="font-heading font-bold text-navy">{member.name}</h3>
                  <p className="text-sm text-primary font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-warmGray-400 leading-relaxed">{member.bio}</p>

                  {/* Hover reveal */}
                  <div className="absolute inset-0 bg-gradient-orange-deep rounded-3xl flex flex-col items-center justify-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-sm font-semibold mb-3">Fun fact:</p>
                    <p className="text-primary-100 text-sm text-center italic">"{member.funFact}"</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  )
}
