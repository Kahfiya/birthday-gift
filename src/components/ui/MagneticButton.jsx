import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Reusable magnetic button with ripple effect
 * Usage: <MagneticButton className="..." onClick={...}>Label</MagneticButton>
 */
export default function MagneticButton({ children, className = '', onClick, style = {}, strength = 0.35, ...props }) {
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [ripples, setRipples] = useState([])

  const onMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    setOffset({
      x: (e.clientX - rect.left - rect.width / 2) * strength,
      y: (e.clientY - rect.top - rect.height / 2) * strength,
    })
  }

  const onMouseLeave = () => setOffset({ x: 0, y: 0 })

  const onMouseDown = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const id = Date.now()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setRipples(r => [...r, { id, x, y }])
    setTimeout(() => setRipples(r => r.filter(rp => rp.id !== id)), 600)
  }

  return (
    <motion.button
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{
        ...style,
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
      }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onMouseDown={onMouseDown}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
      {/* Ripple effects */}
      {ripples.map(({ id, x, y }) => (
        <motion.span
          key={id}
          className="absolute rounded-full bg-white/30 pointer-events-none"
          style={{ left: x, top: y, width: 10, height: 10, marginLeft: -5, marginTop: -5 }}
          initial={{ scale: 0, opacity: 0.6 }}
          animate={{ scale: 15, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      ))}
    </motion.button>
  )
}
