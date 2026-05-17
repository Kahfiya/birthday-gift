import React, { useRef, useState, useCallback } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import confetti from 'canvas-confetti'
import { Music } from 'lucide-react'
import { config } from '../../config'
import { useApp } from '../../context/AppContext'
import { useTranslation } from '../../i18n/translations'
import FloatingHearts3D from '../three/FloatingHearts3D'
import MagneticButton from '../ui/MagneticButton'

export default function Hero() {
  const { musicPlaying, setMusicPlaying, language } = useApp()
  const tr = useTranslation(language)
  const containerRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useTransform(mouseY, [-300, 300], [8, -8])
  const rotateY = useTransform(mouseX, [-300, 300], [-8, 8])

  const handleMouseMove = useCallback((e) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }, [mouseX, mouseY])

  const handleClick = useCallback((e) => {
    // Heart explosion on click
    const x = e.clientX / window.innerWidth
    const y = e.clientY / window.innerHeight
    confetti({
      particleCount: 60,
      spread: 80,
      origin: { x, y },
      shapes: ['heart'],
      colors: ['#B76E79', '#FFB6C1', '#F7E7CE', '#800020'],
    })
  }, [])

  const scrollToGift = () => {
    document.getElementById('gift-box')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
      onClick={handleClick}
    >
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#FFB6C1" />
          <FloatingHearts3D />
          <Sparkles count={80} scale={10} size={2} speed={0.4} color="#FFB6C1" />
        </Canvas>
      </div>

      {/* Parallax Content */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
      >
        {/* Staggered text reveal */}
        <motion.p
          className="font-cursive text-3xl md:text-5xl text-blush-pink mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Happy Birthday
        </motion.p>

        <motion.h1
          className="font-heading text-6xl md:text-9xl font-bold text-rose-gold mb-6 leading-tight"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8, type: 'spring' }}
        >
          {config.yourName}
        </motion.h1>

        <motion.p
          className="font-body text-lg md:text-xl text-champagne/80 mb-10 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          {tr('hero_subtitle')}
        </motion.p>

        {/* CTA Button — magnetic with ripple */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <MagneticButton
            className="px-10 py-4 rounded-full font-heading text-lg font-semibold text-cream"
            style={{
              background: 'linear-gradient(135deg, #B76E79, #800020)',
              boxShadow: '0 0 30px rgba(183,110,121,0.5)',
            }}
            onClick={(e) => { e.stopPropagation(); scrollToGift() }}
          >
            {tr('hero_cta')}
          </MagneticButton>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="mt-16 flex flex-col items-center gap-2 text-blush-pink/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-2xl"
          >
            ↓
          </motion.div>
          <span className="text-xs font-body tracking-widest uppercase">{tr('hero_scroll')}</span>
        </motion.div>
      </motion.div>

      {/* Music Toggle */}
      <motion.button
        className="fixed top-4 right-4 z-50 glass rounded-full p-3 text-blush-pink"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={(e) => {
          e.stopPropagation()
          setMusicPlaying(!musicPlaying)
        }}
        aria-label="Toggle music"
        title={musicPlaying ? 'Pause music' : 'Play music'}
      >
        {musicPlaying ? (
          <div className="flex items-end gap-0.5 h-5 w-5">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="eq-bar flex-1"
                style={{
                  '--duration': `${0.4 + i * 0.1}s`,
                  '--max-height': `${8 + i * 4}px`,
                  height: '4px',
                }}
              />
            ))}
          </div>
        ) : (
          <Music size={18} />
        )}
      </motion.button>
    </section>
  )
}
