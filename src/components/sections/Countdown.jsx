import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { config } from '../../config'
import { useApp } from '../../context/AppContext'
import { useTranslation } from '../../i18n/translations'

function FlipUnit({ value, label }) {
  const [display, setDisplay] = useState(String(value).padStart(2, '0'))
  const [prev, setPrev] = useState(String(value).padStart(2, '0'))
  const [flipping, setFlipping] = useState(false)

  useEffect(() => {
    const next = String(value).padStart(2, '0')
    if (next !== display) {
      setPrev(display)
      setFlipping(true)
      const t = setTimeout(() => {
        setDisplay(next)
        setFlipping(false)
      }, 280)
      return () => clearTimeout(t)
    }
  }, [value])

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-20 h-24 md:w-28 md:h-32" style={{ perspective: 400 }}>

        {/* Top half — static current */}
        <div className="absolute top-0 left-0 w-full h-1/2 overflow-hidden rounded-t-xl neumorphic flex items-end justify-center pb-1 z-10">
          <span className="font-heading text-4xl md:text-5xl font-bold text-rose-gold select-none">
            {display}
          </span>
        </div>

        {/* Bottom half — static current */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 overflow-hidden rounded-b-xl neumorphic flex items-start justify-center pt-1 border-t border-white/5 z-10">
          <span className="font-heading text-4xl md:text-5xl font-bold text-rose-gold select-none">
            {display}
          </span>
        </div>

        {/* Flip animation — top flap */}
        {flipping && (
          <motion.div
            className="absolute top-0 left-0 w-full h-1/2 overflow-hidden rounded-t-xl neumorphic flex items-end justify-center pb-1 z-20"
            style={{ transformOrigin: 'bottom', backfaceVisibility: 'hidden' }}
            initial={{ rotateX: 0 }}
            animate={{ rotateX: -90 }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.6, 1] }}
          >
            <span className="font-heading text-4xl md:text-5xl font-bold text-rose-gold select-none">
              {prev}
            </span>
          </motion.div>
        )}

        {/* Flip animation — bottom flap */}
        {flipping && (
          <motion.div
            className="absolute bottom-0 left-0 w-full h-1/2 overflow-hidden rounded-b-xl neumorphic flex items-start justify-center pt-1 border-t border-white/5 z-20"
            style={{ transformOrigin: 'top', backfaceVisibility: 'hidden' }}
            initial={{ rotateX: 90 }}
            animate={{ rotateX: 0 }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.6, 1], delay: 0.28 }}
          >
            <span className="font-heading text-4xl md:text-5xl font-bold text-rose-gold select-none">
              {display}
            </span>
          </motion.div>
        )}

        {/* Center divider */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-black/50 z-30 pointer-events-none" />
      </div>

      <span className="text-xs font-body text-blush-pink/60 uppercase tracking-widest">{label}</span>
    </div>
  )
}

function calcTimeLeft(targetDate) {
  const diff = new Date(targetDate).getTime() - Date.now()
  if (diff <= 0) return null
  return {
    days:    Math.floor(diff / 86400000),
    hours:   Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  }
}

export default function Countdown() {
  const { language } = useApp()
  const tr = useTranslation(language)
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true })

  const [timeLeft, setTimeLeft] = useState(() => calcTimeLeft(config.nextMilestone.date))
  const [expired, setExpired] = useState(false)

  useEffect(() => {
    // Check immediately
    const initial = calcTimeLeft(config.nextMilestone.date)
    if (!initial) { setExpired(true); return }
    setTimeLeft(initial)

    const id = setInterval(() => {
      const t = calcTimeLeft(config.nextMilestone.date)
      if (!t) {
        setExpired(true)
        clearInterval(id)
        // Celebrate!
        confetti({ particleCount: 120, spread: 100, origin: { y: 0.5 }, colors: ['#B76E79', '#FFB6C1', '#F7E7CE', '#800020'] })
      } else {
        setTimeLeft(t)
      }
    }, 1000)

    return () => clearInterval(id)
  }, [])

  return (
    <section className="py-24 px-4" id="countdown">
      <div className="max-w-3xl mx-auto text-center">

        {/* Title */}
        <motion.div
          ref={titleRef}
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-cursive text-3xl text-blush-pink mb-2">{tr('countdown_cursive')}</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-rose-gold">
            {config.nextMilestone.label}
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-rose-gold to-transparent mx-auto mt-4" />
        </motion.div>

        <AnimatePresence mode="wait">

          {/* ── Expired: celebration ── */}
          {expired && (
            <motion.div
              key="expired"
              className="glass rounded-3xl p-10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, type: 'spring' }}
            >
              <motion.div
                className="text-6xl mb-4"
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                🎉
              </motion.div>
              <h3 className="font-heading text-3xl text-rose-gold mb-2">
                {language === 'en' ? 'The day has arrived!' : 'Harinya sudah tiba!'}
              </h3>
              <p className="font-cursive text-2xl text-blush-pink">
                {language === 'en' ? 'Happy Anniversary, my love 💕' : 'Selamat Anniversary, cintaku 💕'}
              </p>
            </motion.div>
          )}

          {/* ── Active countdown ── */}
          {!expired && timeLeft && (
            <motion.div
              key="countdown"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                <FlipUnit value={timeLeft.days}    label={tr('countdown_days')} />
                <div className="flex items-center text-rose-gold text-4xl font-heading pb-8">:</div>
                <FlipUnit value={timeLeft.hours}   label={tr('countdown_hours')} />
                <div className="flex items-center text-rose-gold text-4xl font-heading pb-8">:</div>
                <FlipUnit value={timeLeft.minutes} label={tr('countdown_minutes')} />
                <div className="flex items-center text-rose-gold text-4xl font-heading pb-8">:</div>
                <FlipUnit value={timeLeft.seconds} label={tr('countdown_seconds')} />
              </div>

              <motion.p
                className="mt-10 font-cursive text-2xl text-blush-pink"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 }}
              >
                {tr('countdown_sub')}
              </motion.p>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </section>
  )
}
