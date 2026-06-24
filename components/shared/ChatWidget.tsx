'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, GraduationCap } from 'lucide-react'

interface Message {
  id: string
  text: string
  from: 'bot' | 'user'
}

const botReplies = [
  "Great question! TeachAI can help you create lesson plans, assessments, and personalized learning paths in minutes. Would you like to see how?",
  "Absolutely! You can try TeachAI for free — no credit card needed. Our free plan includes 5 lesson plans and 3 assessments per month.",
  "Our lesson plan generator works with any subject from Foundation to Year 6. Just tell it your learning objectives and it creates a full, Australian Curriculum-aligned plan.",
  "TeachAI is fully compliant with the Australian Privacy Act. Your students' data is never sold or used to train AI models.",
  "Most teachers save 3–5 hours per week using TeachAI. Some save even more! Shall I show you a quick demo?",
]

let replyIndex = 0

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { id: '0', text: "Hi! I'm TeachAI Assistant. How can I help you today? 👋", from: 'bot' },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const sendMessage = async () => {
    if (!input.trim()) return
    const userMsg: Message = { id: Date.now().toString(), text: input, from: 'user' }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    await new Promise((r) => setTimeout(r, 1200))
    const reply = botReplies[replyIndex % botReplies.length]
    replyIndex++
    setTyping(false)
    setMessages((prev) => [...prev, { id: Date.now().toString(), text: reply, from: 'bot' }])
  }

  return (
    <>
      {/* Floating button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-orange-deep shadow-glow flex items-center justify-center text-white transition-all duration-300 ${open ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        aria-label="Open chat"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-sage flex items-center justify-center">
          <span className="text-white text-xs font-bold">1</span>
        </span>
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-80 sm:w-96 rounded-3xl bg-white shadow-warm-2xl overflow-hidden flex flex-col"
            style={{ maxHeight: '520px' }}
          >
            {/* Header */}
            <div className="bg-gradient-orange-deep px-5 py-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-white text-sm">TeachAI Assistant</p>
                <p className="text-primary-100 text-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-sage inline-block" />
                  Online
                </p>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-cream">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.from === 'user'
                        ? 'bg-gradient-orange-deep text-white rounded-br-sm'
                        : 'bg-white text-warmGray shadow-warm-sm rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm shadow-warm-sm flex gap-1.5 items-center">
                    {[0, 0.15, 0.3].map((d, i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: d }}
                        className="w-2 h-2 rounded-full bg-primary-300"
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-beige-300 bg-white">
              <form
                onSubmit={(e) => { e.preventDefault(); sendMessage() }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything…"
                  className="flex-1 px-4 py-2.5 text-sm bg-cream border border-beige-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
                <button
                  type="submit"
                  className="w-10 h-10 rounded-xl bg-gradient-orange-deep text-white flex items-center justify-center hover:shadow-glow transition-shadow duration-200 flex-shrink-0"
                  aria-label="Send"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
