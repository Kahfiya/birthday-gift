import React from 'react'

export default function LavenderSVG({ size = 1, style = {}, className = '' }) {
  const w = 30 * size
  const h = 80 * size

  return (
    <svg width={w} height={h} viewBox="0 0 30 80" fill="none"
      xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
      <defs>
        <linearGradient id="lavGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#CE93D8" />
          <stop offset="50%" stopColor="#9C27B0" />
          <stop offset="100%" stopColor="#7B1FA2" />
        </linearGradient>
        <linearGradient id="lavGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E1BEE7" />
          <stop offset="100%" stopColor="#AB47BC" />
        </linearGradient>
      </defs>

      {/* Stem */}
      <path d="M15 78 C15 65 14 50 15 35"
        stroke="#81C784" strokeWidth="2" strokeLinecap="round" />

      {/* Small leaves on stem */}
      <path d="M15 65 C10 62 8 58 10 55 C12 52 15 56 15 65Z"
        fill="#66BB6A" opacity="0.8" />
      <path d="M15 65 C20 62 22 58 20 55 C18 52 15 56 15 65Z"
        fill="#66BB6A" opacity="0.8" />
      <path d="M15 52 C10 49 8 45 10 42 C12 39 15 43 15 52Z"
        fill="#66BB6A" opacity="0.7" />
      <path d="M15 52 C20 49 22 45 20 42 C18 39 15 43 15 52Z"
        fill="#66BB6A" opacity="0.7" />

      {/* Flower spike — pairs of tiny flowers */}
      {/* Bottom of spike */}
      <ellipse cx="12" cy="38" rx="3" ry="4" fill="url(#lavGrad)" opacity="0.9"
        transform="rotate(-15 12 38)" />
      <ellipse cx="18" cy="36" rx="3" ry="4" fill="url(#lavGrad)" opacity="0.9"
        transform="rotate(15 18 36)" />

      <ellipse cx="11" cy="31" rx="2.8" ry="3.8" fill="url(#lavGrad2)" opacity="0.9"
        transform="rotate(-10 11 31)" />
      <ellipse cx="19" cy="29" rx="2.8" ry="3.8" fill="url(#lavGrad2)" opacity="0.9"
        transform="rotate(10 19 29)" />

      <ellipse cx="12" cy="24" rx="2.5" ry="3.5" fill="url(#lavGrad)" opacity="0.9"
        transform="rotate(-8 12 24)" />
      <ellipse cx="18" cy="22" rx="2.5" ry="3.5" fill="url(#lavGrad)" opacity="0.9"
        transform="rotate(8 18 22)" />

      <ellipse cx="13" cy="17" rx="2.2" ry="3.2" fill="url(#lavGrad2)" opacity="0.85"
        transform="rotate(-5 13 17)" />
      <ellipse cx="17" cy="15" rx="2.2" ry="3.2" fill="url(#lavGrad2)" opacity="0.85"
        transform="rotate(5 17 15)" />

      {/* Top of spike */}
      <ellipse cx="14" cy="10" rx="2" ry="3" fill="url(#lavGrad)" opacity="0.8" />
      <ellipse cx="16" cy="8" rx="1.8" ry="2.8" fill="url(#lavGrad2)" opacity="0.75" />
      <ellipse cx="15" cy="5" rx="1.5" ry="2.5" fill="url(#lavGrad)" opacity="0.7" />

      {/* Tiny dots for texture */}
      <circle cx="15" cy="37" r="1" fill="#CE93D8" opacity="0.5" />
      <circle cx="15" cy="30" r="1" fill="#CE93D8" opacity="0.5" />
      <circle cx="15" cy="23" r="1" fill="#CE93D8" opacity="0.5" />
      <circle cx="15" cy="16" r="0.8" fill="#CE93D8" opacity="0.4" />
    </svg>
  )
}
