import React, { useEffect, useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useSpring, useMotionValue } from 'framer-motion'
import confetti from 'canvas-confetti'
import BouquetSVG from './BouquetSVG'
import { config } from '../../config'
import { useTranslation } from '../../i18n/translations'

// ─── Premium Easing Curves ────────────────────────────────────
const E = {
  softSpring:    [0.34, 1.56, 0.64, 1],   // bouncy
  smoothDecel:   [0.0,  0.0,  0.2,  1],   // Apple-style
  dramaticEase:  [0.87, 0,    0.13, 1],   // fast start, slow end
  organicIn:     [0.25, 0.46, 0.45, 0.94],
}

// ─── Particle burst at 100% ──────────────────────────────────
function fireClimax() {
  const colors = ['#FF6B35', '#FFB6C1', '#FF1744', '#FFF176', '#FFCC02', '#FF8A65']
  // Left cannon
  confetti({ particleCount: 60, angle: 60,  spread: 70, origin: { x: 0.3, y: 0.5 }, colors, startVelocity: 45 })
  // Right cannon
  confetti({ particleCount: 60, angle: 120, spread: 70, origin: { x: 0.7, y: 0.5 }, colors, startVelocity: 45 })
  // Center burst
  setTimeout(() => {
    confetti({ particleCount: 80, spread: 120, origin: { x: 0.5, y: 0.45 }, colors, startVelocity: 35, gravity: 0.6 })
  }, 200)
  // Pollen sparkles
  setTimeout(() => {
    confetti({ particleCount: 40, spread: 80, origin: { x: 0.5, y: 0.4 }, colors: ['#FFF176', '#FFCC02', '#FFE57F'], startVelocity: 20, gravity: 0.3, scalar: 0.6 })
  }, 400)
}

// ─── Breathing Gift Box ───────────────────────────────────────
function BreathingBox({ phase }) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 })

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    rotateX.set(((e.clientY - cy) / rect.height) * -12)
    rotateY.set(((e.clientX - cx) / rect.width) * 12)
  }, [rotateX, rotateY])

  const handleMouseLeave = useCallback(() => {
    rotateX.set(0)
    rotateY.set(0)
  }, [rotateX, rotateY])

  if (phase !== 'box') return null

  return (
    <motion.div
      className="relative flex flex-col items-center"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
    >
      {/* Ground shadow — breathes with box */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          bottom: -20,
          width: 160,
          height: 20,
          background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 70%)',
          filter: 'blur(8px)',
        }}
        animate={{ scaleX: [1, 1.06, 1], opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Gift box SVG */}
      <motion.div
        animate={{ scale: [1, 1.022, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width="140" height="140" viewBox="0 0 140 140" fill="none">
          <defs>
            <linearGradient id="boxBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B76E79" />
              <stop offset="100%" stopColor="#800020" />
            </linearGradient>
            <linearGradient id="boxLid" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D50000" />
              <stop offset="100%" stopColor="#8B0000" />
            </linearGradient>
            <linearGradient id="ribbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF8A80" />
              <stop offset="50%" stopColor="#FF1744" />
              <stop offset="100%" stopColor="#FF8A80" />
            </linearGradient>
          </defs>
          {/* Box body */}
          <rect x="20" y="70" width="100" height="60" rx="6" fill="url(#boxBody)" />
          {/* Box lid */}
          <rect x="15" y="55" width="110" height="22" rx="5" fill="url(#boxLid)" />
          {/* Ribbon vertical */}
          <rect x="63" y="55" width="14" height="75" fill="url(#ribbon)" opacity="0.9" />
          {/* Ribbon horizontal */}
          <rect x="15" y="63" width="110" height="14" fill="url(#ribbon)" opacity="0.9" />
          {/* Bow left */}
          <path d="M70 62 C55 48 40 44 38 52 C36 60 52 66 70 62Z" fill="#FF1744" />
          <path d="M70 62 C55 48 40 44 38 52 C36 60 52 66 70 62Z" fill="white" opacity="0.12" />
          {/* Bow right */}
          <path d="M70 62 C85 48 100 44 102 52 C104 60 88 66 70 62Z" fill="#FF1744" />
          {/* Bow knot */}
          <ellipse cx="70" cy="62" rx="8" ry="6" fill="#B71C1C" />
          <ellipse cx="70" cy="62" rx="4" ry="3" fill="#FF1744" />
          {/* Shine */}
          <rect x="25" y="72" width="90" height="8" rx="3" fill="white" opacity="0.08" />
          <rect x="20" y="56" width="100" height="6" rx="3" fill="white" opacity="0.12" />
        </svg>
      </motion.div>
    </motion.div>
  )
}

// ─── Pollen / Sparkle Particles ───────────────────────────────
function PollenParticles({ active }) {
  if (!active) return null
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * 360
        const dist = 80 + Math.random() * 120
        const dx = Math.cos((angle * Math.PI) / 180) * dist
        const dy = Math.sin((angle * Math.PI) / 180) * dist - 60
        return (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 4 + Math.random() * 6,
              height: 4 + Math.random() * 6,
              background: ['#FFF176', '#FFCC02', '#FF8A65', '#FFB6C1', '#FF6B35'][i % 5],
              left: '50%',
              top: '45%',
            }}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
            animate={{
              x: dx,
              y: dy,
              scale: [0, 1.5, 0],
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: 1.2 + Math.random() * 0.6,
              delay: Math.random() * 0.3,
              ease: E.smoothDecel,
            }}
          />
        )
      })}
    </div>
  )
}

// ─── Main Preloader ───────────────────────────────────────────
export default function FlowerPreloader({ onComplete, language = 'id' }) {
  const tr = useTranslation(language)

  // Phases: box → blooming → full → climax → exit
  const [phase, setPhase] = useState('box')
  const [progress, setProgress] = useState(0)
  const [showName, setShowName] = useState(false)
  const [climax, setClimax] = useState(false)
  const [exiting, setExiting] = useState(false)
  const heartbeatRef = useRef(null)
  const progressRef = useRef(0)

  // ── Heartbeat SFX ──
  useEffect(() => {
    let ctx
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)()
      const beat = () => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain); gain.connect(ctx.destination)
        osc.frequency.setValueAtTime(80, ctx.currentTime)
        osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.1)
        gain.gain.setValueAtTime(0.2, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15)
        osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.15)
      }
      beat(); setTimeout(beat, 180)
      heartbeatRef.current = setInterval(() => { beat(); setTimeout(beat, 180) }, 900)
    } catch {}
    return () => { clearInterval(heartbeatRef.current); ctx?.close() }
  }, [])

  // ── Phase timeline ──
  useEffect(() => {
    const t = [
      setTimeout(() => setPhase('blooming'), 1200),
      setTimeout(() => setPhase('full'), 2800),
      setTimeout(() => { setPhase('floating'); setShowName(true) }, 3600),
    ]
    return () => t.forEach(clearTimeout)
  }, [])

  // ── Progress bar — smooth with cubic-bezier feel ──
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        // Slow down near 100 for dramatic effect
        const remaining = 100 - p
        const step = remaining > 20
          ? Math.random() * 4 + 2
          : remaining > 5
          ? Math.random() * 1.5 + 0.5
          : 0.3
        const next = p + step
        if (next >= 100) { clearInterval(interval); return 100 }
        return next
      })
    }, 80)
    return () => clearInterval(interval)
  }, [])

  // ── Climax at 100% ──
  useEffect(() => {
    if (progress >= 100 && phase === 'floating' && !climax) {
      setClimax(true)
      clearInterval(heartbeatRef.current)
      fireClimax()
      // Lid lift then dissolve
      setTimeout(() => setExiting(true), 800)
      setTimeout(onComplete, 2000)
    }
  }, [progress, phase, climax, onComplete])

  const bouquetPhase = phase === 'box' ? 'hidden'
    : phase === 'blooming' ? 'blooming'
    : 'floating'

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 55%, #1f0810 0%, #0d0305 55%, #030102 100%)',
      }}
      exit={{
        clipPath: ['circle(100% at 50% 50%)', 'circle(0% at 50% 50%)'],
        opacity: 0,
      }}
      transition={{ duration: 1.0, ease: E.dramaticEase }}
    >

      {/* ── Ambient radial glow ── */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          width: 500, height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(183,110,121,0.15) 0%, rgba(255,107,53,0.08) 40%, transparent 70%)',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -58%)',
        }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ── Background floating petals ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 14 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute select-none"
            style={{
              left: `${8 + (i * 6.5) % 86}%`,
              top: `${8 + (i * 9) % 78}%`,
              fontSize: `${10 + (i % 4) * 4}px`,
              opacity: 0,
            }}
            animate={{
              y: [0, -(20 + (i % 3) * 10), 0],
              rotate: [0, (i % 2 === 0 ? 1 : -1) * (10 + i % 8), 0],
              opacity: [0, 0.35 + (i % 3) * 0.1, 0],
            }}
            transition={{
              duration: 3.5 + (i % 4) * 0.7,
              repeat: Infinity,
              delay: i * 0.28,
              ease: 'easeInOut',
            }}
          >
            {['🌸', '🌹', '✿', '❋', '🌺', '🌷'][i % 6]}
          </motion.div>
        ))}
      </div>

      {/* ── Main content wrapper ── */}
      <motion.div
        className="relative flex flex-col items-center"
        animate={exiting ? {
          scale: [1, 1.08, 0],
          opacity: [1, 1, 0],
          filter: ['blur(0px)', 'blur(0px)', 'blur(20px)'],
        } : {}}
        transition={{ duration: 0.9, ease: E.dramaticEase }}
      >

        {/* ── Phase: Box ── */}
        <AnimatePresence>
          {phase === 'box' && (
            <motion.div
              key="box"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0, y: -20 }}
              transition={{ duration: 0.7, ease: E.softSpring }}
            >
              <BreathingBox phase={phase} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Phase: Stem rising ── */}
        <AnimatePresence>
          {phase === 'blooming' && (
            <motion.div
              key="stem-rise"
              className="absolute"
              style={{ bottom: '100%', left: '50%', transform: 'translateX(-50%)' }}
              initial={{ scaleY: 0, opacity: 1 }}
              animate={{ scaleY: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: E.smoothDecel, transformOrigin: 'bottom' }}
            >
              <svg width="8" height="100" viewBox="0 0 8 100" style={{ transformOrigin: 'bottom' }}>
                <defs>
                  <linearGradient id="stemUp" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#2E7D32" />
                    <stop offset="100%" stopColor="#66BB6A" />
                  </linearGradient>
                </defs>
                <path d="M4 100 C3 75 5 50 4 0" stroke="url(#stemUp)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Phase: Bouquet blooms ── */}
        <AnimatePresence>
          {phase !== 'box' && (
            <motion.div
              key="bouquet"
              initial={{ opacity: 0, y: 40, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: E.softSpring }}
            >
              {/* Sway wrapper */}
              <motion.div
                animate={phase === 'floating' || phase === 'full' ? {
                  rotate: [-1.5, 1.5, -1.5],
                } : {}}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  repeatType: 'mirror',
                }}
                style={{ transformOrigin: 'bottom center' }}
              >
                <BouquetSVG phase={bouquetPhase} scale={0.72} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Pollen burst at climax ── */}
        <PollenParticles active={climax} />

        {/* ── Name reveal ── */}
        <AnimatePresence>
          {showName && (
            <motion.div
              key="name"
              className="text-center mt-2 z-10"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: E.smoothDecel }}
            >
              <motion.p
                className="font-cursive text-3xl md:text-4xl mb-1"
                style={{ color: '#FFB6C1' }}
                animate={{ scale: [1, 1.025, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                {tr('preloader_subtitle')}
              </motion.p>

              <motion.h1
                className="font-heading text-5xl md:text-6xl font-bold"
                style={{ color: '#B76E79' }}
                initial={{ letterSpacing: '0.4em', opacity: 0 }}
                animate={{ letterSpacing: '0.04em', opacity: 1 }}
                transition={{ duration: 1.0, delay: 0.15, ease: E.dramaticEase }}
              >
                {config.yourName}
              </motion.h1>

              <motion.div
                className="flex justify-center gap-2 mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {['🌹', '💕', '✨', '💕', '🌹'].map((e, i) => (
                  <motion.span
                    key={i}
                    className="text-lg"
                    animate={{ y: [0, -7, 0] }}
                    transition={{
                      duration: 1.6,
                      repeat: Infinity,
                      delay: i * 0.18,
                      ease: 'easeInOut',
                    }}
                  >
                    {e}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ── Premium Progress Bar ── */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'floating' || phase === 'full' ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Track */}
        <div
          className="relative rounded-full overflow-visible"
          style={{ width: 220, height: 3, background: 'rgba(255,255,255,0.08)' }}
        >
          {/* Fill */}
          <motion.div
            className="absolute top-0 left-0 h-full rounded-full"
            style={{
              width: `${Math.min(progress, 100)}%`,
              background: 'linear-gradient(90deg, #B76E79, #FFB6C1, #FF6B35)',
              boxShadow: '0 0 8px rgba(255,107,53,0.6)',
            }}
            transition={{ ease: [0.65, 0, 0.35, 1] }}
          />
          {/* Glowing tip */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 rounded-full pointer-events-none"
            style={{
              width: 8,
              height: 8,
              background: '#FF6B35',
              boxShadow: '0 0 12px 4px rgba(255,107,53,0.8)',
              left: `calc(${Math.min(progress, 100)}% - 4px)`,
            }}
          />
        </div>

        {/* Percentage — smooth count */}
        <motion.p
          className="text-xs font-body tabular-nums"
          style={{ color: 'rgba(255,182,193,0.55)', letterSpacing: '0.1em' }}
        >
          {Math.min(Math.round(progress), 100)}%
        </motion.p>
      </motion.div>

    </motion.div>
  )
}
