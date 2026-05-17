import React, { useState, useRef, useEffect, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Play, Pause } from 'lucide-react'
import { config } from '../../config'
import { useApp } from '../../context/AppContext'
import { useTranslation } from '../../i18n/translations'

const COLORS = [
  'from-pink-500 to-rose-700',
  'from-purple-500 to-pink-600',
  'from-rose-500 to-red-700',
  'from-fuchsia-500 to-pink-500',
  'from-red-400 to-rose-600',
]

export default function LoveReasons() {
  const { language } = useApp()
  const tr = useTranslation(language)
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [done, setDone] = useState(false)
  const [autoPlay, setAutoPlay] = useState(false)
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true })
  const autoPlayRef = useRef(null)
  const reasons = config.loveReasons

  const swipe = useCallback((dir) => {
    setDirection(dir)
    const next = current + 1
    if (next >= reasons.length) {
      setDone(true)
      setAutoPlay(false)
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#B76E79', '#FFB6C1', '#F7E7CE', '#800020'],
      })
    } else {
      setCurrent(next)
    }
  }, [current, reasons.length])

  // Auto-play
  useEffect(() => {
    if (!autoPlay || done) return
    autoPlayRef.current = setInterval(() => swipe(1), 2500)
    return () => clearInterval(autoPlayRef.current)
  }, [autoPlay, done, swipe])

  const reset = () => { setCurrent(0); setDone(false); setAutoPlay(false) }

  return (
    <section className="py-24 px-4" id="love-reasons">
      <div className="max-w-lg mx-auto">

        {/* Title */}
        <motion.div
          ref={titleRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-cursive text-3xl text-blush-pink mb-2">{tr('reasons_cursive')}</p>
          <h2 className="font-heading text-5xl font-bold text-rose-gold">{tr('reasons_heading')}</h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-rose-gold to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Card Stack */}
        <div className="relative h-80 flex items-center justify-center">
          {/* Background stacked cards */}
          {[2, 1].map((offset) => (
            <div
              key={offset}
              className={`absolute w-72 h-64 rounded-3xl bg-gradient-to-br ${COLORS[(current + offset) % COLORS.length]}`}
              style={{
                transform: `rotate(${offset * 4}deg) scale(${1 - offset * 0.05})`,
                opacity: offset === 2 ? 0.3 : 0.6,
              }}
            />
          ))}

          {/* Active card */}
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div
                key={current}
                className={`absolute w-72 h-64 rounded-3xl bg-gradient-to-br ${COLORS[current % COLORS.length]} flex flex-col items-center justify-center p-8 shadow-2xl select-none`}
                initial={{ scale: 0.8, opacity: 0, rotate: direction * 15 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ x: direction * 320, opacity: 0, rotate: direction * 20 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.7}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 80) swipe(info.offset.x > 0 ? 1 : -1)
                }}
                whileDrag={{ scale: 1.05 }}
              >
                <div className="text-6xl mb-4 pointer-events-none">{reasons[current].icon}</div>
                <p className="text-white text-center font-body text-base leading-relaxed pointer-events-none">
                  {reasons[current].text}
                </p>
                <div className="absolute bottom-4 text-white/50 text-xs pointer-events-none">
                  {current + 1} / {reasons.length}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="done"
                className="absolute w-72 h-64 rounded-3xl glass flex flex-col items-center justify-center p-8"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <div className="text-5xl mb-4">💕</div>
                <p className="font-heading text-xl text-rose-gold text-center mb-2">
                  {tr('reasons_done_heading')}
                </p>
                <p className="font-body text-sm text-blush-pink/70 text-center mb-4">
                  {tr('reasons_done_sub')}
                </p>
                <button
                  className="px-4 py-2 rounded-full bg-rose-gold text-cream text-sm font-body"
                  onClick={reset}
                >
                  {tr('reasons_again')}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Controls */}
        {!done && (
          <div className="flex justify-center items-center gap-4 mt-8">
            {/* Prev */}
            <motion.button
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-xl text-blush-pink"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                if (current > 0) { setDirection(-1); setCurrent(c => c - 1) }
              }}
              disabled={current === 0}
              style={{ opacity: current === 0 ? 0.3 : 1 }}
            >
              ←
            </motion.button>

            {/* Auto-play toggle */}
            <motion.button
              className={`w-12 h-12 rounded-full flex items-center justify-center ${
                autoPlay ? 'bg-rose-gold text-cream' : 'glass text-blush-pink'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setAutoPlay(a => !a)}
              title={autoPlay ? 'Pause auto-play' : 'Auto-play'}
            >
              {autoPlay ? <Pause size={18} /> : <Play size={18} />}
            </motion.button>

            {/* Heart / Next */}
            <motion.button
              className="w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-lg"
              style={{ background: 'linear-gradient(135deg, #B76E79, #800020)' }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => swipe(1)}
            >
              💕
            </motion.button>

            {/* Next */}
            <motion.button
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-xl text-blush-pink"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => swipe(1)}
            >
              →
            </motion.button>
          </div>
        )}

        {/* Dot progress */}
        {!done && (
          <div className="flex justify-center gap-1.5 mt-6">
            {reasons.map((_, i) => (
              <div
                key={i}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? 'w-4 h-2 bg-rose-gold'
                    : i < current
                    ? 'w-2 h-2 bg-rose-gold/50'
                    : 'w-2 h-2 bg-white/20'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
