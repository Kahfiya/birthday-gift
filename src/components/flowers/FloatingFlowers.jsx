import React, { useState, useCallback, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import RoseSVG from './RoseSVG'
import BabysBreathSVG from './BabysBreathSVG'
import LavenderSVG from './LavenderSVG'

const LOVE_MESSAGES = [
  'Kamu adalah bunga terindah di hidupku 🌹',
  'Setiap hari bersamamu seperti musim semi ✨',
  'Kamu membuat dunia lebih berwarna 🌸',
  'Cintaku untukmu mekar setiap hari 💕',
  'Kamu adalah keajaiban yang aku syukuri 🌺',
  'Bersamamu, hidupku penuh warna 🌷',
  'Kamu adalah alasan aku tersenyum 😊',
]

const FLOWER_TYPES = ['rose', 'babysbreath', 'lavender']

function DraggableFlower({ id, x, y, type, size, rotation }) {
  const [bloomed, setBloomed] = useState(false)
  const [message, setMessage] = useState('')
  const [pos, setPos] = useState({ x, y })
  const [isDragging, setIsDragging] = useState(false)

  const FlowerComp = type === 'rose' ? RoseSVG
    : type === 'babysbreath' ? BabysBreathSVG
    : LavenderSVG

  const handleTap = () => {
    if (isDragging) return
    if (bloomed) return
    setBloomed(true)
    setMessage(LOVE_MESSAGES[Math.floor(Math.random() * LOVE_MESSAGES.length)])
    setTimeout(() => setBloomed(false), 2800)
  }

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0.15}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={(_, info) => {
        // Update position after drag
        setPos(p => ({ x: p.x + info.offset.x, y: p.y + info.offset.y }))
        setTimeout(() => setIsDragging(false), 50)
      }}
      onTap={handleTap}
      style={{
        position: 'absolute',
        left: pos.x,
        top: pos.y,
        cursor: isDragging ? 'grabbing' : 'grab',
        zIndex: isDragging ? 50 : bloomed ? 40 : 10,
        touchAction: 'none',
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{
        scale: bloomed ? 1.5 : 1,
        opacity: 1,
        rotate: bloomed ? rotation + 8 : rotation,
        y: isDragging ? 0 : [0, -(8 + (id % 3) * 4), 0],
      }}
      transition={{
        scale: { type: 'spring', stiffness: 300, damping: 18 },
        opacity: { duration: 0.4 },
        rotate: { duration: 0.3 },
        y: isDragging ? { duration: 0 } : {
          duration: 3 + (id % 3) * 0.6,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: id * 0.25,
        },
      }}
      whileHover={{ scale: bloomed ? 1.5 : 1.15 }}
    >
      <FlowerComp size={size} />

      {/* Popup — always renders ABOVE the flower, never below */}
      <AnimatePresence>
        {bloomed && (
          <motion.div
            className="absolute glass rounded-2xl px-3 py-2 text-xs font-body text-blush-pink pointer-events-none"
            style={{
              bottom: '115%',          // always above the flower
              left: '50%',
              transform: 'translateX(-50%)',
              whiteSpace: 'nowrap',
              minWidth: 170,
              textAlign: 'center',
              zIndex: 999,
              boxShadow: '0 4px 20px rgba(183,110,121,0.3)',
            }}
            initial={{ opacity: 0, y: 10, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.85 }}
            transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {message}
            {/* Sparkles */}
            {['✨', '💕', '🌸'].map((e, i) => (
              <motion.span
                key={i}
                className="absolute text-sm pointer-events-none"
                style={{ top: -12, left: `${15 + i * 32}%` }}
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: [0, 1, 0], y: -18 }}
                transition={{ duration: 0.9, delay: i * 0.12 }}
              >
                {e}
              </motion.span>
            ))}
            {/* Arrow pointing down to flower */}
            <div
              style={{
                position: 'absolute',
                bottom: -6,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 0,
                height: 0,
                borderLeft: '6px solid transparent',
                borderRight: '6px solid transparent',
                borderTop: '6px solid rgba(255,255,255,0.12)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FloatingFlowers({ count = 8, containerHeight = 160 }) {
  const containerRef = useRef(null)
  const [containerWidth, setContainerWidth] = useState(600)

  useEffect(() => {
    const update = () => {
      if (containerRef.current) setContainerWidth(containerRef.current.offsetWidth)
    }
    update()
    const ro = new ResizeObserver(update)
    if (containerRef.current) ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [])

  // Generate initial positions spread evenly across width
  const flowers = useRef(
    Array.from({ length: count }, (_, i) => ({
      id: i,
      // Spread evenly with some randomness
      x: Math.round((i / count) * 85 + Math.random() * 8),  // % of width
      y: Math.round(15 + Math.random() * 55),                // % of height
      type: FLOWER_TYPES[i % FLOWER_TYPES.length],
      size: 0.38 + (i % 3) * 0.1,
      rotation: -15 + Math.random() * 30,
    }))
  ).current

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: containerHeight,
        overflow: 'visible',   // allow popup to show above container
      }}
    >
      {flowers.map(f => (
        <DraggableFlower
          key={f.id}
          {...f}
          x={Math.round((f.x / 100) * Math.max(containerWidth - 60, 200))}
          y={Math.round((f.y / 100) * Math.max(containerHeight - 60, 80))}
        />
      ))}
    </div>
  )
}
