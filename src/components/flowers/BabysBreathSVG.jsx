import React from 'react'

export default function BabysBreathSVG({ size = 1, style = {}, className = '' }) {
  const w = 60 * size
  const h = 80 * size

  return (
    <svg width={w} height={h} viewBox="0 0 60 80" fill="none"
      xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
      <defs>
        <radialGradient id="dotGrad" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFB6C1" />
        </radialGradient>
      </defs>

      {/* Main stem */}
      <path d="M30 78 C30 65 29 55 30 45" stroke="#81C784" strokeWidth="1.5" strokeLinecap="round" />

      {/* Branch left 1 */}
      <path d="M30 60 C24 55 18 50 14 46" stroke="#81C784" strokeWidth="1" strokeLinecap="round" />
      {/* Branch right 1 */}
      <path d="M30 60 C36 55 42 50 46 46" stroke="#81C784" strokeWidth="1" strokeLinecap="round" />

      {/* Branch left 2 */}
      <path d="M22 53 C17 48 12 44 9 40" stroke="#81C784" strokeWidth="0.8" strokeLinecap="round" />
      {/* Branch right 2 */}
      <path d="M38 53 C43 48 48 44 51 40" stroke="#81C784" strokeWidth="0.8" strokeLinecap="round" />

      {/* Branch left 3 */}
      <path d="M30 50 C26 44 22 40 18 36" stroke="#81C784" strokeWidth="0.8" strokeLinecap="round" />
      {/* Branch right 3 */}
      <path d="M30 50 C34 44 38 40 42 36" stroke="#81C784" strokeWidth="0.8" strokeLinecap="round" />

      {/* Tiny flowers — dots at branch tips */}
      {/* Left cluster */}
      <circle cx="14" cy="46" r="2.5" fill="url(#dotGrad)" opacity="0.85" />
      <circle cx="10" cy="43" r="2" fill="url(#dotGrad)" opacity="0.8" />
      <circle cx="9" cy="40" r="2.5" fill="url(#dotGrad)" opacity="0.85" />
      <circle cx="6" cy="37" r="1.8" fill="url(#dotGrad)" opacity="0.75" />
      <circle cx="18" cy="36" r="2" fill="url(#dotGrad)" opacity="0.8" />
      <circle cx="15" cy="33" r="1.5" fill="url(#dotGrad)" opacity="0.7" />

      {/* Right cluster */}
      <circle cx="46" cy="46" r="2.5" fill="url(#dotGrad)" opacity="0.85" />
      <circle cx="50" cy="43" r="2" fill="url(#dotGrad)" opacity="0.8" />
      <circle cx="51" cy="40" r="2.5" fill="url(#dotGrad)" opacity="0.85" />
      <circle cx="54" cy="37" r="1.8" fill="url(#dotGrad)" opacity="0.75" />
      <circle cx="42" cy="36" r="2" fill="url(#dotGrad)" opacity="0.8" />
      <circle cx="45" cy="33" r="1.5" fill="url(#dotGrad)" opacity="0.7" />

      {/* Center top cluster */}
      <circle cx="30" cy="45" r="2.5" fill="url(#dotGrad)" opacity="0.85" />
      <circle cx="27" cy="42" r="2" fill="url(#dotGrad)" opacity="0.8" />
      <circle cx="33" cy="42" r="2" fill="url(#dotGrad)" opacity="0.8" />
      <circle cx="30" cy="39" r="2.5" fill="url(#dotGrad)" opacity="0.85" />
      <circle cx="26" cy="36" r="1.8" fill="url(#dotGrad)" opacity="0.75" />
      <circle cx="34" cy="36" r="1.8" fill="url(#dotGrad)" opacity="0.75" />
      <circle cx="30" cy="33" r="2" fill="url(#dotGrad)" opacity="0.8" />

      {/* Pink accent dots */}
      <circle cx="12" cy="44" r="1.2" fill="#FFB6C1" opacity="0.6" />
      <circle cx="48" cy="44" r="1.2" fill="#FFB6C1" opacity="0.6" />
      <circle cx="30" cy="37" r="1.2" fill="#FFB6C1" opacity="0.6" />
    </svg>
  )
}
