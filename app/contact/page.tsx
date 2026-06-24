'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, CheckCircle, Loader2 } from 'lucide-react'
import SectionHeader from '@/components/shared/SectionHeader'
import MotionWrapper from '@/components/animations/MotionWrapper'

const roles = ['Teacher', 'Department Head', 'Curriculum Coordinator', 'Principal/Admin', 'District Leader', 'Other']

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', organization: '', role: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500)) // Simulate API call
    setLoading(false)
    setSuccess(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <div className="pt-20">
      <section className="section-padding bg-gradient-warm">
        <div className="container-custom">
          <SectionHeader
            badge="Contact Us"
            title="Let's talk about "
            highlight="your teaching"
            subtitle="Request a demo, ask a question, or just say hello. We respond within one business day."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {/* Contact info */}
            <MotionWrapper direction="right">
              <div className="space-y-6">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@teachai.app' },
                  { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
                  { icon: MapPin, label: 'Office', value: 'Austin, Texas, USA' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-warmGray-300 font-semibold uppercase tracking-wide">{label}</p>
                      <p className="text-warmGray font-medium">{value}</p>
                    </div>
                  </div>
                ))}

                <div className="rounded-2xl bg-white p-6 shadow-warm-md">
                  <h3 className="font-heading font-bold text-navy mb-2">Schedule a Demo</h3>
                  <p className="text-sm text-warmGray-400 mb-4">See TeachAI in action with a personalized 30-minute walkthrough.</p>
                  <div className="space-y-2">
                    {['Monday 10am–4pm', 'Wednesday 9am–3pm', 'Thursday 1pm–5pm', 'Friday 10am–2pm'].map((slot) => (
                      <button
                        key={slot}
                        className="w-full text-left px-4 py-2.5 rounded-xl border border-beige-300 hover:border-primary hover:bg-primary-50 text-sm text-warmGray-400 transition-colors duration-200"
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </MotionWrapper>

            {/* Form */}
            <MotionWrapper delay={0.2} className="lg:col-span-2">
              <div className="bg-white rounded-3xl p-8 shadow-warm-xl">
                <AnimatePresence mode="wait">
                  {success ? (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-center py-12"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                        className="w-20 h-20 mx-auto rounded-full bg-primary-100 flex items-center justify-center mb-6"
                      >
                        <CheckCircle className="w-10 h-10 text-primary" />
                      </motion.div>
                      <h3 className="font-heading font-bold text-2xl text-navy mb-2">Message sent!</h3>
                      <p className="text-warmGray-400">We'll get back to you within one business day. Check your email for a confirmation.</p>
                    </motion.div>
                  ) : (
                    <motion.form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="relative">
                          <label className="block text-xs font-semibold text-warmGray-400 mb-1.5 uppercase tracking-wide">Name *</label>
                          <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            placeholder="Your full name"
                            className="input-warm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-warmGray-400 mb-1.5 uppercase tracking-wide">Email *</label>
                          <input
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            placeholder="your@school.edu"
                            className="input-warm"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-warmGray-400 mb-1.5 uppercase tracking-wide">School / Organization</label>
                        <input
                          name="organization"
                          value={form.organization}
                          onChange={handleChange}
                          placeholder="Lincoln Elementary School"
                          className="input-warm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-warmGray-400 mb-1.5 uppercase tracking-wide">Your Role</label>
                        <select name="role" value={form.role} onChange={handleChange} className="input-warm">
                          <option value="">Select your role…</option>
                          {roles.map((r) => <option key={r}>{r}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-warmGray-400 mb-1.5 uppercase tracking-wide">Message *</label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          placeholder="Tell us how we can help…"
                          className="input-warm resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Sending…
                          </>
                        ) : (
                          'Send Message'
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>
    </div>
  )
}
