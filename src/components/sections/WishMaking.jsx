import React, { useState, useRef, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { useApp } from '../../context/AppContext'
import { useTranslation } from '../../i18n/translations'

const CANDLES = 5

export default function WishMaking() {
  const { language } = useApp()
  const tr = useTranslation(language)
  const [blown, setBlown] = useState(false)
  const [holding, setHolding] = useState(false)
  const [micActive, setMicActive] = useState(false)
  const [wishMade, setWishMade] = useState(false)
  const [micError, setMicError] = useState('')
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true })
  const holdTimer = useRef(null)
  const analyserRef = useRef(null)
  const micStreamRef = useRef(null)

  const startMic = async () => {
    setMicError('')
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError('Browser kamu tidak mendukung akses mikrofon.')
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      micStreamRef.current = stream
      const ctx = new AudioContext()
      const source = ctx.createMediaStreamSource(stream)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 256
      source.connect(analyser)
      analyserRef.current = analyser
      setMicActive(true)
      const data = new Uint8Array(analyser.frequencyBinCount)
      const check = () => {
        if (!analyserRef.current) return
        analyserRef.current.getByteFrequencyData(data)
        const avg = data.reduce((a, b) => a + b, 0) / data.length
        if (avg > 30) { blowCandles(); stopMic() }
        else requestAnimationFrame(check)
      }
      requestAnimationFrame(check)
    } catch (err) {
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setMicError('Izin mikrofon ditolak. Aktifkan izin mic di pengaturan browser.')
      } else if (err.name === 'NotFoundError') {
        setMicError('Mikrofon tidak ditemukan di perangkat ini.')
      } else {
        setMicError('Mikrofon tidak dapat diakses. Coba tiup dengan tombol tahan.')
      }
    }
  }

  const stopMic = () => {
    micStreamRef.current?.getTracks().forEach(t => t.stop())
    micStreamRef.current = null
    analyserRef.current = null
    setMicActive(false)
  }

  const blowCandles = () => {
    if (blown) return
    setBlown(true)
    setWishMade(true)
    const colors = ['#B76E79', '#FFB6C1', '#F7E7CE', '#800020', '#ff9eb5', '#fff']
    let count = 0
    const firework = () => {
      confetti({ particleCount: 80, angle: Math.random() * 360, spread: 100, origin: { x: Math.random(), y: Math.random() * 0.5 }, colors, startVelocity: 40 })
      count++
      if (count < 8) setTimeout(firework, 300)
    }
    firework()
  }

  const handleHoldStart = () => {
    setHolding(true)
    holdTimer.current = setTimeout(blowCandles, 1500)
  }
  const handleHoldEnd = () => {
    setHolding(false)
    clearTimeout(holdTimer.current)
  }

  useEffect(() => () => { stopMic(); clearTimeout(holdTimer.current) }, [])

  return (
    <section className="py-24 px-4" id="wish-making">
      <div className="max-w-2xl mx-auto text-center">

        {/* Title */}
        <motion.div
          ref={titleRef}
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-cursive text-3xl text-blush-pink mb-2">{tr('wish_cursive')}</p>
          <h2 className="font-heading text-5xl font-bold text-rose-gold">{tr('wish_heading')}</h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-rose-gold to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Cake */}
        <motion.div
          className="flex flex-col items-center mb-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Candles */}
          <div className="flex gap-4 mb-2">
            {Array.from({ length: CANDLES }).map((_, i) => (
              <div key={i} className="flex flex-col items-center">
                <AnimatePresence>
                  {!blown && (
                    <motion.div
                      className="flame"
                      exit={{ scaleY: 0, opacity: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                    />
                  )}
                </AnimatePresence>
                <div
                  className="w-4 h-12 rounded-sm"
                  style={{
                    background: `hsl(${i * 40 + 340}, 60%, 70%)`,
                    boxShadow: blown ? 'none' : '0 0 8px rgba(255,200,100,0.5)',
                  }}
                />
              </div>
            ))}
          </div>

          {/* Cake layers */}
          <div className="relative">
            <div
              className="w-48 h-16 rounded-t-full mx-auto flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #FFB6C1, #B76E79)' }}
            >
              <span className="font-cursive text-white text-lg">{language === 'en' ? 'Happy Birthday!' : 'Selamat Ulang Tahun!'}</span>
            </div>
            <div
              className="w-64 h-20 rounded-b-2xl mx-auto flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #B76E79, #800020)' }}
            >
              <span className="font-heading text-white text-xl font-bold">🎂</span>
            </div>
            <div className="w-72 h-4 rounded-full mx-auto" style={{ background: '#F7E7CE' }} />
          </div>
        </motion.div>

        {/* Wish Made */}
        <AnimatePresence>
          {wishMade && (
            <motion.div
              className="glass rounded-3xl p-8 mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-5xl mb-4">🌟</div>
              <h3 className="font-heading text-2xl text-rose-gold mb-2">{tr('wish_made_heading')}</h3>
              <p className="font-cursive text-xl text-blush-pink">{tr('wish_made_sub')}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Blow buttons */}
        {!blown && (
          <div className="flex flex-col items-center gap-4">
            <p className="font-body text-blush-pink/70 text-sm">{tr('wish_hint')}</p>
            <div className="flex gap-4 flex-wrap justify-center">
              <motion.button
                className="px-8 py-4 rounded-full font-heading text-cream transition-all"
                style={{
                  background: holding ? 'linear-gradient(135deg,#800020,#B76E79)' : 'linear-gradient(135deg,#B76E79,#800020)',
                  boxShadow: holding ? '0 0 40px rgba(183,110,121,0.9)' : '0 0 20px rgba(183,110,121,0.4)',
                  transform: holding ? 'scale(0.95)' : 'scale(1)',
                }}
                onMouseDown={handleHoldStart}
                onMouseUp={handleHoldEnd}
                onTouchStart={handleHoldStart}
                onTouchEnd={handleHoldEnd}
              >
                {holding ? tr('wish_blowing') : tr('wish_hold')}
              </motion.button>
              <motion.button
                className={`px-6 py-4 rounded-full font-body text-sm ${micActive ? 'bg-red-500 text-white' : 'glass text-blush-pink'}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={micActive ? stopMic : startMic}
              >
                {micActive ? tr('wish_listening') : tr('wish_mic')}
              </motion.button>
            </div>
            {micError && (
              <motion.p
                className="text-red-400 text-xs font-body mt-2 max-w-xs text-center"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
              >
                ⚠️ {micError}
              </motion.p>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
