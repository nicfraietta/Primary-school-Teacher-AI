'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cookie } from 'lucide-react'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem('cookies-accepted')
    if (!accepted) setTimeout(() => setVisible(true), 2000)
  }, [])

  const accept = () => {
    localStorage.setItem('cookies-accepted', 'true')
    setVisible(false)
  }

  const customize = () => {
    localStorage.setItem('cookies-accepted', 'essential')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-6 left-6 z-50 max-w-sm bg-white rounded-3xl shadow-warm-2xl border border-beige-300 p-5"
        >
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
              <Cookie className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-navy text-sm mb-1">We use cookies</p>
              <p className="text-xs text-warmGray-400 leading-relaxed">
                We use cookies to improve your experience and analyze usage. No student data is ever stored.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={customize} className="flex-1 py-2 text-xs font-semibold text-warmGray-400 border border-warmGray-200 rounded-xl hover:bg-beige transition-colors">
              Essential Only
            </button>
            <button onClick={accept} className="flex-1 py-2 text-xs font-semibold text-white bg-gradient-orange-deep rounded-xl hover:shadow-glow transition-shadow">
              Accept All
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
