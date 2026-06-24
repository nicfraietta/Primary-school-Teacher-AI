'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Clock, User, ChevronRight, Search } from 'lucide-react'
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/lib/constants'
import SectionHeader from '@/components/shared/SectionHeader'
import MotionWrapper from '@/components/animations/MotionWrapper'
import { StaggerContainer, StaggerItem } from '@/components/animations/MotionWrapper'
import { cn } from '@/lib/utils'

const categoryColors: Record<string, string> = {
  pedagogy: 'bg-primary-100 text-primary-700',
  assessment: 'bg-amber-100 text-amber-700',
  curriculum: 'bg-sage-light text-sage',
  'teacher-stories': 'bg-navy-100 text-navy-600',
  research: 'bg-coral-light text-coral',
  tutorials: 'bg-beige-300 text-warmGray',
}

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = BLOG_POSTS.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featured = BLOG_POSTS[0]

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 bg-gradient-warm">
        <div className="container-custom">
          <SectionHeader
            badge="Resources"
            title="Teaching insights, "
            highlight="delivered"
            subtitle="Research-backed articles, practical guides, and teacher stories to help you grow."
          />

          {/* Search */}
          <MotionWrapper delay={0.3} className="max-w-lg mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-warmGray-300" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles…"
                className="input-warm pl-12"
              />
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* Featured post */}
      {!search && activeCategory === 'all' && (
        <section className="py-12 bg-white border-b border-beige-300">
          <div className="container-custom">
            <MotionWrapper>
              <div className="rounded-3xl bg-beige overflow-hidden shadow-warm-lg hover:shadow-warm-xl transition-shadow duration-300 group cursor-pointer">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="bg-gradient-orange-deep min-h-[280px] flex items-center justify-center p-12">
                    <div className="text-white text-center">
                      <span className="text-8xl font-bold opacity-20">01</span>
                    </div>
                  </div>
                  <div className="p-10 flex flex-col justify-center">
                    <span className={cn('badge-orange mb-4 inline-block w-fit', categoryColors[featured.category])}>
                      {featured.category}
                    </span>
                    <h2 className="font-heading font-bold text-2xl text-navy mb-3 group-hover:text-primary transition-colors">
                      {featured.title}
                    </h2>
                    <p className="text-warmGray-400 mb-5 leading-relaxed">{featured.excerpt}</p>
                    <div className="flex items-center gap-4 text-sm text-warmGray-300">
                      <div className="flex items-center gap-1.5">
                        <User className="w-4 h-4" />
                        {featured.author}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {featured.readTime} min read
                      </div>
                    </div>
                    <Link href={`/resources/${featured.slug}`} className="btn-primary mt-6 self-start text-sm py-2.5 px-5">
                      Read Article <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </section>
      )}

      {/* Category filters */}
      <section className="py-8 bg-white border-b border-beige-300 sticky top-20 z-30 shadow-warm-sm">
        <div className="container-custom">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200',
                  activeCategory === cat.id
                    ? 'bg-primary text-white shadow-warm-sm'
                    : 'bg-beige text-warmGray-400 hover:bg-primary-50 hover:text-primary'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts grid */}
      <section className="section-padding bg-beige-50">
        <div className="container-custom">
          {filtered.length > 0 ? (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post) => (
                <StaggerItem key={post.id}>
                  <Link href={`/resources/${post.slug}`} className="block group">
                    <div className="bg-white rounded-3xl overflow-hidden shadow-warm-md hover:shadow-warm-xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                      <div className="bg-gradient-warm h-48 flex items-center justify-center border-b border-beige-200">
                        <div className="text-6xl font-bold text-primary-100">{post.id.padStart(2, '0')}</div>
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <span className={cn('badge-orange mb-3 w-fit text-xs', categoryColors[post.category] || '')}>
                          {post.category}
                        </span>
                        <h3 className="font-heading font-bold text-navy mb-2 group-hover:text-primary transition-colors leading-snug">
                          {post.title}
                        </h3>
                        <p className="text-sm text-warmGray-400 leading-relaxed flex-1">{post.excerpt}</p>
                        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-beige-200 text-xs text-warmGray-300">
                          <div className="flex items-center gap-1">
                            <User className="w-3.5 h-3.5" />
                            {post.author}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {post.readTime} min
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : (
            <div className="text-center py-16">
              <p className="text-warmGray-300 text-lg">No articles match your search.</p>
              <button onClick={() => { setSearch(''); setActiveCategory('all') }} className="btn-primary mt-4">
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
