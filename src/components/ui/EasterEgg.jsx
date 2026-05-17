import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'

export default function EasterEgg() {
  const [show, setShow] = useState(false)
  const [heartCount, setHeartCount] = useState(0)

  // Konami code
  useEffect(() => {
    const handler = () => {
      setShow(true)
      fireConfetti()
      setTimeout(() => setShow(false), 5000)
    }
    window.addEventListener('konami', handler)
    return () => window.removeEventListener('konami', handler)
  }, [])

  // Click heart 10 times
  useEffect(() => {
    if (heartCount >= 10) {
      fireConfetti()
      setHeartCount(0)
    }
  }, [heartCount])

  const fireConfetti = () => {
    const end = Date.now() + 3000
    const colors = ['#B76E79', '#FFB6C1', '#F7E7CE', '#800020']
    ;(function frame() {
      confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 }, colors })
      confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 }, colors })
      if (Date.now() < end) requestAnimationFrame(frame)
    })()
  }

  return (
    <>
      {/* Hidden heart click counter */}
      <button
        className="fixed bottom-4 left-4 z-50 opacity-20 hover:opacity-60 transition-opacity text-rose-gold text-2xl"
        onClick={() => setHeartCount(c => c + 1)}
        aria-label="Secret heart"
        style={{ cursor: 'none' }}
      >
        ♥
      </button>

      <AnimatePresence>
        {show && (
          <motion.div
            className="fixed inset-0 z-[99990] flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
          >
            <div className="glass rounded-3xl p-10 text-center max-w-sm mx-4">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="font-heading text-3xl text-rose-gold mb-2">Easter Egg Found!</h2>
              <p className="font-cursive text-2xl text-blush-pink">
                You are my greatest adventure ✨
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
