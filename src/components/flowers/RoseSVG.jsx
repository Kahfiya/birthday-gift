import React from 'react'

/**
 * Hand-drawn style Rose SVG
 * size: scale multiplier (1 = 80×120px)
 * color: petal color override
 */
export default function RoseSVG({ size = 1, color = null, style = {}, className = '' }) {
  const w = 80 * size
  const h = 120 * size

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 80 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      <defs>
        <radialGradient id="petalGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={color || '#FF6B6B'} />
          <stop offset="60%" stopColor={color || '#FF1744'} />
          <stop offset="100%" stopColor="#D50000" />
        </radialGradient>
        <radialGradient id="petalGrad2" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={color || '#FF8A80'} />
          <stop offset="100%" stopColor={color || '#FF1744'} />
        </radialGradient>
        <linearGradient id="stemGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#388E3C" />
          <stop offset="50%" stopColor="#4CAF50" />
          <stop offset="100%" stopColor="#2E7D32" />
        </linearGradient>
        <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#66BB6A" />
          <stop offset="100%" stopColor="#388E3C" />
        </linearGradient>
      </defs>

      {/* Stem */}
      <path
        d="M40 115 C39 100 38 85 40 70"
        stroke="url(#stemGrad)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Thorns */}
      <path d="M39 95 L34 91" stroke="#388E3C" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M40 82 L45 78" stroke="#388E3C" strokeWidth="1.5" strokeLinecap="round" />

      {/* Left leaf */}
      <path
        d="M38 90 C30 85 24 78 28 70 C32 62 40 68 38 90Z"
        fill="url(#leafGrad)"
        opacity="0.9"
      />
      <path d="M38 90 C33 80 30 72 28 70" stroke="#2E7D32" strokeWidth="0.8" opacity="0.6" />

      {/* Right leaf */}
      <path
        d="M42 80 C50 75 56 68 52 60 C48 52 40 58 42 80Z"
        fill="url(#leafGrad)"
        opacity="0.9"
      />
      <path d="M42 80 C47 70 50 62 52 60" stroke="#2E7D32" strokeWidth="0.8" opacity="0.6" />

      {/* Sepal (green base of flower) */}
      <path d="M32 58 C34 52 40 50 46 52 C50 54 48 60 40 62 C32 60 30 60 32 58Z"
        fill="#4CAF50" opacity="0.8" />
      <path d="M36 58 C37 52 40 50 40 50" stroke="#388E3C" strokeWidth="1" opacity="0.6" />
      <path d="M44 58 C43 52 40 50 40 50" stroke="#388E3C" strokeWidth="1" opacity="0.6" />

      {/* Back petals (layer 1) */}
      <ellipse cx="28" cy="42" rx="10" ry="14"
        fill="url(#petalGrad)" opacity="0.7"
        transform="rotate(-30 28 42)" />
      <ellipse cx="52" cy="42" rx="10" ry="14"
        fill="url(#petalGrad)" opacity="0.7"
        transform="rotate(30 52 42)" />
      <ellipse cx="40" cy="28" rx="10" ry="14"
        fill="url(#petalGrad)" opacity="0.7" />

      {/* Middle petals (layer 2) */}
      <ellipse cx="24" cy="48" rx="9" ry="13"
        fill="url(#petalGrad2)" opacity="0.85"
        transform="rotate(-50 24 48)" />
      <ellipse cx="56" cy="48" rx="9" ry="13"
        fill="url(#petalGrad2)" opacity="0.85"
        transform="rotate(50 56 48)" />
      <ellipse cx="40" cy="34" rx="9" ry="13"
        fill="url(#petalGrad2)" opacity="0.85" />

      {/* Front petals (layer 3 - innermost) */}
      <ellipse cx="32" cy="50" rx="8" ry="11"
        fill="url(#petalGrad)" opacity="0.95"
        transform="rotate(-20 32 50)" />
      <ellipse cx="48" cy="50" rx="8" ry="11"
        fill="url(#petalGrad)" opacity="0.95"
        transform="rotate(20 48 50)" />

      {/* Center */}
      <circle cx="40" cy="46" r="7" fill="#D50000" opacity="0.9" />
      <circle cx="40" cy="46" r="4" fill="#B71C1C" opacity="0.8" />
      <circle cx="38" cy="44" r="1.5" fill="#FF8A80" opacity="0.6" />

      {/* Petal highlights */}
      <path d="M32 42 C33 38 36 36 38 38" stroke="#FF8A80" strokeWidth="0.8" opacity="0.5" strokeLinecap="round" />
      <path d="M48 42 C47 38 44 36 42 38" stroke="#FF8A80" strokeWidth="0.8" opacity="0.5" strokeLinecap="round" />
    </svg>
  )
}
