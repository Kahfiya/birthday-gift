import React, { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { config } from '../../config'
import { useTranslation } from '../../i18n/translations'

export default function Preloader({ onComplete, language = 'id' }) {
  const tr = useTranslation(language)
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('heart')
  const heartbeatRef = useRef(null)

  // Heartbeat SFX via Web Audio API (no file needed)
  useEffect(() => {
    let ctx
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)()
      const playBeat = () => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.frequency.setValueAtTime(80, ctx.currentTime)
        osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.1)
        gain.gain.setValueAtTime(0.3, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15)
        osc.start(ctx.currentTime)
        osc.stop(ctx.currentTime + 0.15)
      }
      // Double beat pattern
      playBeat()
      setTimeout(playBeat, 180)
      heartbeatRef.current = setInterval(() => {
        playBeat()
        setTimeout(playBeat, 180)
      }, 900)
    } catch { /* audio not available */ }

    return () => {
      clearInterval(heartbeatRef.current)
      ctx?.close()
    }
  }, [])

  // Progress simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        const next = p + Math.random() * 8 + 2
        if (next >= 100) { clearInterval(interval); return 100 }
        return next
      })
    }, 80)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress >= 50) setPhase('name')
    if (progress >= 100) {
      setPhase('done')
      clearInterval(heartbeatRef.current)
      setTimeout(onComplete, 1200)
    }
  }, [progress, onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center gradient-mesh"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      {/* Heart → Name */}
      <div className="relative mb-12 min-h-[160px] flex items-center justify-center">
        {phase === 'heart' && (
          <motion.div
            className="text-8xl animate-heartbeat"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            💕
          </motion.div>
        )}
        {phase !== 'heart' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="font-cursive text-5xl text-blush-pink mb-2">{tr('preloader_subtitle')}</p>
            <h1 className="font-heading text-6xl font-bold text-rose-gold">{config.yourName}</h1>
            <div className="flex justify-center gap-2 mt-3">
              {['✨', '💕', '🌸', '💕', '✨'].map((e, i) => (
                <motion.span
                  key={i}
                  className="text-2xl"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  {e}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Progress bar */}
      <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, #B76E79, #FFB6C1, #F7E7CE)',
            width: `${Math.min(progress, 100)}%`,
          }}
        />
      </div>
      <p className="mt-3 text-sm text-blush-pink/60 font-body tabular-nums">
        {Math.min(Math.round(progress), 100)}%
      </p>

      {/* Floating hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-rose-gold/20 select-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 20 + 10}px`,
            }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2] }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            ♥
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
