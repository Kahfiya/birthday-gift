import React from 'react'

export default function EucalyptusSVG({ size = 1, style = {}, className = '' }) {
  const w = 50 * size
  const h = 100 * size

  return (
    <svg width={w} height={h} viewBox="0 0 50 100" fill="none"
      xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
      <defs>
        <linearGradient id="eucaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A5D6A7" />
          <stop offset="50%" stopColor="#81C784" />
          <stop offset="100%" stopColor="#66BB6A" />
        </linearGradient>
        <linearGradient id="eucaGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C8E6C9" />
          <stop offset="100%" stopColor="#81C784" />
        </linearGradient>
      </defs>

      {/* Main stem */}
      <path d="M25 98 C25 80 24 60 25 40 C25 30 25 20 25 10"
        stroke="#558B2F" strokeWidth="2" strokeLinecap="round" />

      {/* Leaf pairs — alternating left/right */}
      {/* Pair 1 - bottom */}
      <ellipse cx="16" cy="82" rx="9" ry="6" fill="url(#eucaGrad)"
        transform="rotate(-30 16 82)" />
      <path d="M16 82 C20 79 24 80 25 82" stroke="#4CAF50" strokeWidth="0.8" opacity="0.6" />

      <ellipse cx="34" cy="76" rx="9" ry="6" fill="url(#eucaGrad2)"
        transform="rotate(30 34 76)" />
      <path d="M34 76 C30 73 26 74 25 76" stroke="#4CAF50" strokeWidth="0.8" opacity="0.6" />

      {/* Pair 2 */}
      <ellipse cx="15" cy="66" rx="8.5" ry="5.5" fill="url(#eucaGrad)"
        transform="rotate(-25 15 66)" />
      <path d="M15 66 C19 63 23 64 25 66" stroke="#4CAF50" strokeWidth="0.8" opacity="0.6" />

      <ellipse cx="35" cy="60" rx="8.5" ry="5.5" fill="url(#eucaGrad2)"
        transform="rotate(25 35 60)" />
      <path d="M35 60 C31 57 27 58 25 60" stroke="#4CAF50" strokeWidth="0.8" opacity="0.6" />

      {/* Pair 3 */}
      <ellipse cx="16" cy="50" rx="8" ry="5" fill="url(#eucaGrad)"
        transform="rotate(-20 16 50)" />
      <path d="M16 50 C20 47 23 48 25 50" stroke="#4CAF50" strokeWidth="0.8" opacity="0.6" />

      <ellipse cx="34" cy="44" rx="8" ry="5" fill="url(#eucaGrad2)"
        transform="rotate(20 34 44)" />
      <path d="M34 44 C30 41 27 42 25 44" stroke="#4CAF50" strokeWidth="0.8" opacity="0.6" />

      {/* Pair 4 */}
      <ellipse cx="17" cy="34" rx="7" ry="4.5" fill="url(#eucaGrad)"
        transform="rotate(-15 17 34)" />
      <path d="M17 34 C20 31 23 32 25 34" stroke="#4CAF50" strokeWidth="0.7" opacity="0.6" />

      <ellipse cx="33" cy="28" rx="7" ry="4.5" fill="url(#eucaGrad2)"
        transform="rotate(15 33 28)" />
      <path d="M33 28 C30 25 27 26 25 28" stroke="#4CAF50" strokeWidth="0.7" opacity="0.6" />

      {/* Top small leaves */}
      <ellipse cx="20" cy="18" rx="5.5" ry="3.5" fill="url(#eucaGrad)"
        transform="rotate(-10 20 18)" />
      <ellipse cx="30" cy="13" rx="5" ry="3" fill="url(#eucaGrad2)"
        transform="rotate(10 30 13)" />
      <ellipse cx="25" cy="8" rx="4" ry="2.5" fill="url(#eucaGrad)" />

      {/* Silver-green sheen dots */}
      <circle cx="16" cy="82" r="1.5" fill="#E8F5E9" opacity="0.4" />
      <circle cx="34" cy="76" r="1.5" fill="#E8F5E9" opacity="0.4" />
      <circle cx="15" cy="66" r="1.5" fill="#E8F5E9" opacity="0.4" />
      <circle cx="35" cy="60" r="1.5" fill="#E8F5E9" opacity="0.4" />
    </svg>
  )
}
