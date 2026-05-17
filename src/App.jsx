import React, { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'

import { AppContext } from './context/AppContext'
import CustomCursor from './components/ui/CustomCursor'
import ScrollProgress from './components/ui/ScrollProgress'
import AudioManager from './components/ui/AudioManager'
import LanguageToggle from './components/ui/LanguageToggle'
import EasterEgg from './components/ui/EasterEgg'
import BottomNav from './components/ui/BottomNav'
import PageTransition from './components/ui/PageTransition'

import Preloader from './components/sections/Preloader'
import FlowerPreloader from './components/flowers/FlowerPreloader'
import Hero from './components/sections/Hero'
import Timeline from './components/sections/Timeline'
import Gallery from './components/sections/Gallery'
import LoveLetter from './components/sections/LoveLetter'
import LoveReasons from './components/sections/LoveReasons'
import OurSong from './components/sections/OurSong'
import Quiz from './components/sections/Quiz'
import GiftBox from './components/sections/GiftBox'
import Countdown from './components/sections/Countdown'
import WishMaking from './components/sections/WishMaking'
import Guestbook from './components/sections/Guestbook'
import Footer from './components/sections/Footer'

// ParticleBackground loaded lazily to avoid blocking render
import { lazy, Suspense } from 'react'
const ParticleBackground = lazy(() => import('./components/ui/ParticleBackground'))

export default function App() {
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState(() => localStorage.getItem('bday-theme') || 'dark')
  const [language, setLanguage] = useState(() => localStorage.getItem('bday-lang') || 'id')
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [musicMuted, setMusicMuted] = useState(false)
  const lenisRef = useRef(null)

  // Persist theme
  useEffect(() => {
    localStorage.setItem('bday-theme', theme)
  }, [theme])

  // Persist language
  useEffect(() => {
    localStorage.setItem('bday-lang', language)
  }, [language])

  // Smooth scroll with Lenis
  useEffect(() => {
    let lenis
    try {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })
      lenisRef.current = lenis
      let rafId
      function raf(time) {
        lenis.raf(time)
        rafId = requestAnimationFrame(raf)
      }
      rafId = requestAnimationFrame(raf)
      return () => {
        cancelAnimationFrame(rafId)
        lenis.destroy()
      }
    } catch (e) {
      console.warn('Lenis init failed:', e)
    }
  }, [])

  // Apply theme class
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.classList.toggle('light', theme === 'light')
  }, [theme])

  // Konami code
  useEffect(() => {
    const seq = []
    const konami = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]
    const handler = (e) => {
      seq.push(e.keyCode)
      if (seq.length > konami.length) seq.shift()
      if (seq.join(',') === konami.join(',')) {
        window.dispatchEvent(new CustomEvent('konami'))
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // Console easter egg
  useEffect(() => {
    console.log('%c💕 Happy Birthday, Sayang! 💕', 'color:#B76E79;font-size:24px;font-weight:bold;font-family:serif;')
    console.log('%cYou found the secret message! I love you more than all the stars in the sky. ✨', 'color:#FFB6C1;font-size:14px;')
  }, [])

  const contextValue = {
    theme, setTheme,
    language, setLanguage,
    musicPlaying, setMusicPlaying,
    musicMuted, setMusicMuted,
    lenis: lenisRef,
  }

  return (
    <AppContext.Provider value={contextValue}>
      <div className="min-h-screen font-body gradient-mesh text-cream overflow-x-hidden">

        {/* Particles — lazy loaded, won't block render */}
        <Suspense fallback={null}>
          <ParticleBackground />
        </Suspense>

        {/* Global UI */}
        <CustomCursor />
        <ScrollProgress />
        <AudioManager />
        <LanguageToggle />
        <EasterEgg />
        <BottomNav />
        <PageTransition />

        {/* Preloader — Flower Bloom Edition */}
        <AnimatePresence>
          {loading && (
            <FlowerPreloader
              onComplete={() => setLoading(false)}
              language={language}
            />
          )}
        </AnimatePresence>

        {/* Main Content — staggered fade-up reveal after preloader */}
        {!loading && (
          <motion.main
            className="pb-24 md:pb-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.0, 0.0, 0.2, 1] }}
          >
            <Hero />
            <Timeline />
            <Gallery />
            <LoveLetter />
            <LoveReasons />
            <OurSong />
            <Quiz />
            <GiftBox />
            <Countdown />
            <WishMaking />
            <Guestbook />
            <Footer />
          </motion.main>
        )}
      </div>
    </AppContext.Provider>
  )
}
