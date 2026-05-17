import React from 'react'
import { motion } from 'framer-motion'
import RoseSVG from './RoseSVG'
import BabysBreathSVG from './BabysBreathSVG'
import LavenderSVG from './LavenderSVG'
import EucalyptusSVG from './EucalyptusSVG'

/**
 * Full bouquet composition
 * phase: 'hidden' | 'blooming' | 'full' | 'floating'
 */
export default function BouquetSVG({ phase = 'full', scale = 1, className = '' }) {
  const isVisible = phase !== 'hidden'

  // Stagger delays for each element
  const getDelay = (i) => i * 0.12

  const bloomVariants = {
    hidden: { scale: 0, opacity: 0, y: 20 },
    visible: (i) => ({
      scale: 1,
      opacity: 1,
      y: 0,
      transition: {
        delay: getDelay(i),
        duration: 0.6,
        type: 'spring',
        stiffness: 180,
        damping: 14,
      },
    }),
  }

  const floatVariants = {
    animate: (i) => ({
      y: [0, -8 - (i % 3) * 4, 0],
      rotate: [-1 + (i % 3), 1 + (i % 2), -1 + (i % 3)],
      transition: {
        duration: 3 + (i % 3) * 0.5,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: i * 0.2,
      },
    }),
  }

  return (
    <div
      className={`relative select-none ${className}`}
      style={{ width: 320 * scale, height: 420 * scale }}
    >
      <svg
        width={320 * scale}
        height={420 * scale}
        viewBox="0 0 320 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          {/* Wrapping paper gradient */}
          <linearGradient id="wrapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EFEBE9" />
            <stop offset="40%" stopColor="#D7CCC8" />
            <stop offset="100%" stopColor="#BCAAA4" />
          </linearGradient>
          {/* Ribbon gradient */}
          <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B71C1C" />
            <stop offset="30%" stopColor="#D50000" />
            <stop offset="60%" stopColor="#FF1744" />
            <stop offset="100%" stopColor="#D50000" />
          </linearGradient>
          {/* Paper texture pattern */}
          <pattern id="paperTexture" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="transparent" />
            <line x1="0" y1="4" x2="8" y2="4" stroke="#BCAAA4" strokeWidth="0.3" opacity="0.3" />
            <line x1="4" y1="0" x2="4" y2="8" stroke="#BCAAA4" strokeWidth="0.3" opacity="0.2" />
          </pattern>
          {/* Shadow */}
          <filter id="bouquetShadow">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#00000030" />
          </filter>
        </defs>

        {/* Wrapping paper — cone shape */}
        <path
          d="M100 420 L80 280 C78 260 90 240 110 235 L160 225 L210 235 C230 240 242 260 240 280 L220 420 Z"
          fill="url(#wrapGrad)"
          filter="url(#bouquetShadow)"
        />
        {/* Paper texture overlay */}
        <path
          d="M100 420 L80 280 C78 260 90 240 110 235 L160 225 L210 235 C230 240 242 260 240 280 L220 420 Z"
          fill="url(#paperTexture)"
          opacity="0.4"
        />
        {/* Paper fold lines */}
        <path d="M160 225 L140 420" stroke="#BCAAA4" strokeWidth="0.8" opacity="0.4" />
        <path d="M160 225 L180 420" stroke="#BCAAA4" strokeWidth="0.8" opacity="0.4" />
        <path d="M120 240 L105 420" stroke="#BCAAA4" strokeWidth="0.6" opacity="0.3" />
        <path d="M200 240 L215 420" stroke="#BCAAA4" strokeWidth="0.6" opacity="0.3" />

        {/* Paper top edge fold */}
        <path
          d="M80 280 C90 270 110 265 130 268 L160 270 L190 268 C210 265 230 270 240 280"
          stroke="#BCAAA4" strokeWidth="1.5" fill="none" opacity="0.6"
        />

        {/* Ribbon band */}
        <rect x="120" y="268" width="80" height="18" rx="3" fill="url(#ribbonGrad)" opacity="0.9" />
        {/* Ribbon sheen */}
        <rect x="120" y="268" width="80" height="6" rx="3" fill="white" opacity="0.15" />

        {/* Bow left loop */}
        <path
          d="M160 272 C145 260 130 255 128 262 C126 269 140 275 160 272Z"
          fill="url(#ribbonGrad)"
        />
        <path
          d="M160 272 C145 260 130 255 128 262 C126 269 140 275 160 272Z"
          fill="white" opacity="0.1"
        />
        {/* Bow right loop */}
        <path
          d="M160 272 C175 260 190 255 192 262 C194 269 180 275 160 272Z"
          fill="url(#ribbonGrad)"
        />
        {/* Bow center knot */}
        <ellipse cx="160" cy="272" rx="8" ry="6" fill="#B71C1C" />
        <ellipse cx="160" cy="272" rx="4" ry="3" fill="#D50000" />
        {/* Bow tails */}
        <path d="M155 278 C148 290 145 300 148 308" stroke="url(#ribbonGrad)" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M165 278 C172 290 175 300 172 308" stroke="url(#ribbonGrad)" strokeWidth="4" strokeLinecap="round" fill="none" />
      </svg>

      {/* ── Eucalyptus leaves (back layer) ── */}
      {[
        { x: 30, y: 80, rot: -35, s: 0.85, i: 0 },
        { x: 240, y: 90, rot: 35, s: 0.8, i: 1 },
        { x: 55, y: 110, rot: -20, s: 0.75, i: 2 },
        { x: 215, y: 115, rot: 20, s: 0.75, i: 3 },
      ].map(({ x, y, rot, s, i }) => (
        <motion.div
          key={`euca-${i}`}
          custom={i}
          variants={bloomVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          style={{
            position: 'absolute',
            left: x * scale,
            top: y * scale,
            transform: `rotate(${rot}deg)`,
            transformOrigin: 'bottom center',
            zIndex: 1,
          }}
        >
          <motion.div
            custom={i}
            variants={floatVariants}
            animate={phase === 'floating' ? 'animate' : undefined}
          >
            <EucalyptusSVG size={s * scale} />
          </motion.div>
        </motion.div>
      ))}

      {/* ── Lavender stems ── */}
      {[
        { x: 60, y: 60, rot: -25, s: 0.9, i: 4 },
        { x: 230, y: 65, rot: 25, s: 0.85, i: 5 },
        { x: 80, y: 80, rot: -10, s: 0.8, i: 6 },
        { x: 210, y: 85, rot: 10, s: 0.8, i: 7 },
        { x: 145, y: 50, rot: 0, s: 0.9, i: 8 },
      ].map(({ x, y, rot, s, i }) => (
        <motion.div
          key={`lav-${i}`}
          custom={i}
          variants={bloomVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          style={{
            position: 'absolute',
            left: x * scale,
            top: y * scale,
            transform: `rotate(${rot}deg)`,
            transformOrigin: 'bottom center',
            zIndex: 2,
          }}
        >
          <motion.div
            custom={i}
            variants={floatVariants}
            animate={phase === 'floating' ? 'animate' : undefined}
          >
            <LavenderSVG size={s * scale} />
          </motion.div>
        </motion.div>
      ))}

      {/* ── Baby's Breath clusters ── */}
      {[
        { x: 40, y: 100, rot: -15, s: 0.85, i: 9 },
        { x: 220, y: 105, rot: 15, s: 0.8, i: 10 },
        { x: 70, y: 120, rot: -5, s: 0.75, i: 11 },
        { x: 195, y: 125, rot: 5, s: 0.75, i: 12 },
        { x: 130, y: 90, rot: -8, s: 0.8, i: 13 },
        { x: 165, y: 88, rot: 8, s: 0.8, i: 14 },
      ].map(({ x, y, rot, s, i }) => (
        <motion.div
          key={`bb-${i}`}
          custom={i}
          variants={bloomVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          style={{
            position: 'absolute',
            left: x * scale,
            top: y * scale,
            transform: `rotate(${rot}deg)`,
            transformOrigin: 'bottom center',
            zIndex: 3,
            opacity: 0.85,
          }}
        >
          <motion.div
            custom={i}
            variants={floatVariants}
            animate={phase === 'floating' ? 'animate' : undefined}
          >
            <BabysBreathSVG size={s * scale} />
          </motion.div>
        </motion.div>
      ))}

      {/* ── Roses (front layer) ── */}
      {[
        // Back row
        { x: 75, y: 95, rot: -20, s: 0.75, i: 15 },
        { x: 115, y: 80, rot: -8, s: 0.8, i: 16 },
        { x: 155, y: 72, rot: 0, s: 0.9, i: 17 },
        { x: 195, y: 80, rot: 8, s: 0.8, i: 18 },
        { x: 230, y: 95, rot: 20, s: 0.75, i: 19 },
        // Middle row
        { x: 90, y: 115, rot: -12, s: 0.85, i: 20 },
        { x: 130, y: 100, rot: -4, s: 0.95, i: 21 },
        { x: 170, y: 98, rot: 4, s: 0.95, i: 22 },
        { x: 210, y: 115, rot: 12, s: 0.85, i: 23 },
        // Front row
        { x: 105, y: 130, rot: -6, s: 1.0, i: 24 },
        { x: 148, y: 118, rot: 0, s: 1.05, i: 25 },
        { x: 190, y: 130, rot: 6, s: 1.0, i: 26 },
      ].map(({ x, y, rot, s, i }) => (
        <motion.div
          key={`rose-${i}`}
          custom={i}
          variants={bloomVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          style={{
            position: 'absolute',
            left: x * scale,
            top: y * scale,
            transform: `rotate(${rot}deg)`,
            transformOrigin: 'bottom center',
            zIndex: 4 + Math.floor(i / 5),
          }}
        >
          <motion.div
            custom={i}
            variants={floatVariants}
            animate={phase === 'floating' ? 'animate' : undefined}
            whileHover={phase === 'floating' ? {
              scale: 1.15,
              rotate: rot + 5,
              transition: { duration: 0.3 },
            } : undefined}
          >
            <RoseSVG size={s * scale} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}
