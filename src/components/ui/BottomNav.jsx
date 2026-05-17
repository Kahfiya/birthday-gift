import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_ITEMS = [
  { id: 'hero',         icon: '🏠', label: 'Home' },
  { id: 'timeline',     icon: '💫', label: 'Story' },
  { id: 'gallery',      icon: '📸', label: 'Gallery' },
  { id: 'love-letter',  icon: '💌', label: 'Letter' },
  { id: 'gift-box',     icon: '🎁', label: 'Gift' },
  { id: 'wish-making',  icon: '🎂', label: 'Wish' },
  { id: 'guestbook',    icon: '📝', label: 'Wishes' },
]

// Mini hearts that burst on click
function HeartBurst({ id }) {
  const hearts = ['💕', '✨', '🌸', '💖', '⭐']
  return (
    <AnimatePresence>
      {Array.from({ length: 5 }).map((_, i) => {
        const angle = (i / 5) * 360
        const rad = (angle * Math.PI) / 180
        const x = Math.cos(rad) * 28
        const y = Math.sin(rad) * 28
        return (
          <motion.span
            key={`${id}-${i}`}
            className="absolute text-[10px] pointer-events-none select-none"
            style={{ top: '50%', left: '50%', translateX: '-50%', translateY: '-50%' }}
            initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
            animate={{ opacity: 0, x, y, scale: 1.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            {hearts[i]}
          </motion.span>
        )
      })}
    </AnimatePresence>
  )
}

export default function BottomNav() {
  const [active, setActive] = useState('hero')
  const [visible, setVisible] = useState(false)
  const [burst, setBurst] = useState(null)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.5)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observers = []
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { threshold: 0.4 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
    setBurst(id)
    setTimeout(() => setBurst(null), 600)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:hidden"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          aria-label="Bottom navigation"
        >
          <div
            className="rounded-2xl px-2 py-2 flex items-center gap-1 shadow-2xl border border-rose-gold/20"
            style={{
              background: 'linear-gradient(135deg, rgba(30,10,15,0.85), rgba(50,10,20,0.85))',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 8px 32px rgba(183,110,121,0.15), inset 0 1px 0 rgba(255,255,255,0.05)',
            }}
          >
            {NAV_ITEMS.map(({ id, icon, label }) => (
              <motion.button
                key={id}
                className="relative flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl transition-all min-w-[44px] min-h-[44px] justify-center overflow-visible"
                style={{
                  background: active === id
                    ? 'linear-gradient(135deg, rgba(183,110,121,0.35), rgba(128,0,32,0.25))'
                    : 'transparent',
                  boxShadow: active === id ? '0 0 12px rgba(183,110,121,0.3)' : 'none',
                }}
                whileTap={{ scale: 0.85 }}
                whileHover={{ scale: 1.1 }}
                onClick={() => scrollTo(id)}
                aria-label={label}
              >
                {/* Heart burst on click */}
                {burst === id && <HeartBurst id={id} />}

                {/* Icon with bounce when active */}
                <motion.span
                  className="text-lg leading-none"
                  animate={active === id ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  {icon}
                </motion.span>

                <span
                  className="text-[9px] font-body leading-none"
                  style={{ color: active === id ? '#FFB6C1' : 'rgba(183,110,121,0.45)' }}
                >
                  {label}
                </span>

                {/* Active indicator dot */}
                {active === id && (
                  <motion.div
                    className="absolute -bottom-0.5 w-1 h-1 rounded-full"
                    style={{ background: 'linear-gradient(135deg,#B76E79,#800020)' }}
                    layoutId="nav-dot"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
