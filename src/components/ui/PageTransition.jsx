import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Curtain wipe page transition — plays once on first load
 */
export default function PageTransition() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    // Curtain lifts after a short delay
    const t = setTimeout(() => setVisible(false), 600)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[99998] pointer-events-none"
          style={{ background: 'linear-gradient(135deg, #0d0508, #1a0a0f)' }}
          initial={{ scaleY: 1, transformOrigin: 'top' }}
          exit={{ scaleY: 0, transformOrigin: 'top' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        />
      )}
    </AnimatePresence>
  )
}
