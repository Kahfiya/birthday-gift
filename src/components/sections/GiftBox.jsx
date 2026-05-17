import React, { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import confetti from 'canvas-confetti'
import { config } from '../../config'
import { useApp } from '../../context/AppContext'
import { useTranslation } from '../../i18n/translations'
import GiftBox3D from '../three/GiftBox3D'

export default function GiftBox() {
  const { language } = useApp()
  const tr = useTranslation(language)
  const [opened, setOpened] = useState(false)
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true })

  const handleOpen = () => {
    if (opened) return
    setOpened(true)
    const colors = ['#B76E79', '#FFB6C1', '#F7E7CE', '#800020', '#ff9eb5']
    let count = 0
    const burst = () => {
      confetti({ particleCount: 40, angle: 60,  spread: 70, origin: { x: 0.3, y: 0.5 }, colors })
      confetti({ particleCount: 40, angle: 120, spread: 70, origin: { x: 0.7, y: 0.5 }, colors })
      confetti({ particleCount: 30, spread: 100, origin: { x: 0.5, y: 0.4 }, colors })
      count++
      if (count < 4) setTimeout(burst, 400)
    }
    burst()
  }

  return (
    <section className="py-24 px-4" id="gift-box">
      <div className="max-w-2xl mx-auto">

        {/* Title */}
        <motion.div
          ref={titleRef}
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-cursive text-3xl text-blush-pink mb-2">{tr('gift_cursive')}</p>
          <h2 className="font-heading text-5xl font-bold text-rose-gold">{tr('gift_heading')}</h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-rose-gold to-transparent mx-auto mt-4" />
        </motion.div>

        {/* 3D Gift Box */}
        <div className="h-72 mb-8">
          <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
            <ambientLight intensity={0.6} />
            <pointLight position={[5, 5, 5]} intensity={1} color="#FFB6C1" />
            <pointLight position={[-5, -5, 5]} intensity={0.5} color="#B76E79" />
            <GiftBox3D opened={opened} />
            <OrbitControls enableZoom={false} autoRotate={!opened} autoRotateSpeed={2} />
          </Canvas>
        </div>

        {/* Open Button */}
        {!opened && (
          <motion.div className="text-center">
            <motion.button
              className="px-10 py-4 rounded-full font-heading text-lg text-cream shadow-2xl"
              style={{ background: 'linear-gradient(135deg,#B76E79,#800020)', boxShadow: '0 0 40px rgba(183,110,121,0.6)' }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 60px rgba(183,110,121,0.9)' }}
              whileTap={{ scale: 0.95 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              onClick={handleOpen}
            >
              {tr('gift_open')}
            </motion.button>
          </motion.div>
        )}

        {/* Gift Contents */}
        <AnimatePresence>
          {opened && (
            <motion.div
              className="glass rounded-3xl p-8 text-center"
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {/* Floating hearts */}
              <div className="flex justify-center gap-3 mb-6">
                {['💕', '🌸', '✨', '🌸', '💕'].map((e, i) => (
                  <motion.span
                    key={i}
                    className="text-2xl"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  >
                    {e}
                  </motion.span>
                ))}
              </div>

              <h3 className="font-heading text-2xl text-rose-gold mb-2">{tr('gift_love')}</h3>
              <p className="font-body text-blush-pink/80 mb-8">{tr('gift_promises')}</p>

              {/* Promise Coupons */}
              <div className="space-y-3 mb-6">
                {config.promises.map((promise, i) => (
                  <motion.div
                    key={i}
                    className="glass rounded-xl px-5 py-3 text-left font-body text-sm text-champagne"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    {promise}
                  </motion.div>
                ))}
              </div>

              <p className="font-cursive text-2xl text-blush-pink">{tr('gift_redeem')}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
