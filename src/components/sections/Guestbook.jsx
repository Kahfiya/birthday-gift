import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Send } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useTranslation } from '../../i18n/translations'

const STICKY_COLORS = [
  'bg-yellow-100 text-yellow-900',
  'bg-pink-100 text-pink-900',
  'bg-blue-100 text-blue-900',
  'bg-green-100 text-green-900',
  'bg-purple-100 text-purple-900',
]
const ROTATIONS = [-3, 2, -1, 3, -2, 1, -3, 2]
const EMOJIS = ['❤️', '😍', '🥰', '💕', '✨', '🎉', '🌸', '💖']
const STORAGE_KEY = 'birthday-guestbook'

export default function Guestbook() {
  const { language } = useApp()
  const tr = useTranslation(language)
  const [messages, setMessages] = useState([])
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true })

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      setMessages(saved)
    } catch {}
  }, [])

  const save = (msgs) => {
    setMessages(msgs)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(msgs))
  }

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim() || !text.trim()) return
    setSubmitting(true)
    setTimeout(() => {
      const newMsg = {
        id: Date.now(),
        name: name.trim(),
        text: text.trim(),
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        reactions: {},
        color: STICKY_COLORS[Math.floor(Math.random() * STICKY_COLORS.length)],
        rotate: ROTATIONS[Math.floor(Math.random() * ROTATIONS.length)],
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
      }
      save([newMsg, ...messages])
      setName('')
      setText('')
      setSubmitting(false)
    }, 600)
  }

  const react = (id, emoji) => {
    const updated = messages.map(m => {
      if (m.id !== id) return m
      const reactions = { ...m.reactions }
      reactions[emoji] = (reactions[emoji] || 0) + 1
      return { ...m, reactions }
    })
    save(updated)
  }

  return (
    <section className="py-24 px-4" id="guestbook">
      <div className="max-w-5xl mx-auto">

        {/* Title */}
        <motion.div
          ref={titleRef}
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-cursive text-3xl text-blush-pink mb-2">{tr('guest_cursive')}</p>
          <h2 className="font-heading text-5xl font-bold text-rose-gold">{tr('guest_heading')}</h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-rose-gold to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Form */}
        <motion.form
          className="glass rounded-3xl p-8 mb-12 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={submit}
        >
          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder={tr('guest_name')}
              value={name}
              onChange={e => setName(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-body text-cream placeholder-blush-pink/40 focus:outline-none focus:border-rose-gold transition-colors"
              maxLength={50}
            />
            <textarea
              placeholder={tr('guest_text')}
              value={text}
              onChange={e => setText(e.target.value)}
              rows={3}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-body text-cream placeholder-blush-pink/40 focus:outline-none focus:border-rose-gold transition-colors resize-none"
              maxLength={200}
            />
            <motion.button
              type="submit"
              className="flex items-center justify-center gap-2 py-3 rounded-xl font-heading text-cream"
              style={{ background: 'linear-gradient(135deg, #B76E79, #800020)' }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={submitting}
            >
              {submitting ? (
                <motion.div
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                />
              ) : (
                <><Send size={16} /> {tr('guest_send')}</>
              )}
            </motion.button>
          </div>
        </motion.form>

        {/* Sticky Notes */}
        {messages.length > 0 && (
          <div className="masonry-grid">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  className={`masonry-item sticky-note rounded-xl p-4 shadow-lg ${msg.color}`}
                  style={{ '--rotate': `${msg.rotate}deg` }}
                  initial={{ opacity: 0, scale: 0.8, rotate: msg.rotate }}
                  animate={{ opacity: 1, scale: 1, rotate: msg.rotate }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-heading font-bold text-sm">{msg.name}</span>
                    <span className="text-lg">{msg.emoji}</span>
                  </div>
                  <p className="font-body text-sm leading-relaxed mb-3">{msg.text}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs opacity-50">{msg.date}</span>
                    <div className="flex gap-1">
                      {['❤️', '😍', '✨'].map(e => (
                        <button
                          key={e}
                          className="text-xs hover:scale-125 transition-transform"
                          onClick={() => react(msg.id, e)}
                        >
                          {e}{msg.reactions?.[e] ? ` ${msg.reactions[e]}` : ''}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {messages.length === 0 && (
          <p className="text-center text-blush-pink/40 font-body text-sm">{tr('guest_empty')}</p>
        )}
      </div>
    </section>
  )
}
