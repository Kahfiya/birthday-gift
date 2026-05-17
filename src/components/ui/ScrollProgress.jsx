import React, { useEffect, useState } from 'react'

// Color stops mapped to scroll progress 0→1
const COLOR_STOPS = [
  { at: 0,    color: '#B76E79' },  // rose gold  — hero
  { at: 0.15, color: '#FFB6C1' },  // blush pink — timeline
  { at: 0.30, color: '#F7E7CE' },  // champagne  — gallery
  { at: 0.45, color: '#B76E79' },  // rose gold  — letter
  { at: 0.60, color: '#800020' },  // burgundy   — reasons
  { at: 0.75, color: '#FFB6C1' },  // blush pink — gift/countdown
  { at: 0.90, color: '#B76E79' },  // rose gold  — wish/guestbook
  { at: 1,    color: '#F7E7CE' },  // champagne  — footer
]

function lerpColor(a, b, t) {
  const hex = (h) => [
    parseInt(h.slice(1, 3), 16),
    parseInt(h.slice(3, 5), 16),
    parseInt(h.slice(5, 7), 16),
  ]
  const [ar, ag, ab] = hex(a)
  const [br, bg, bb] = hex(b)
  const r = Math.round(ar + (br - ar) * t)
  const g = Math.round(ag + (bg - ag) * t)
  const bl = Math.round(ab + (bb - ab) * t)
  return `rgb(${r},${g},${bl})`
}

function getProgressColor(progress) {
  for (let i = 0; i < COLOR_STOPS.length - 1; i++) {
    const a = COLOR_STOPS[i]
    const b = COLOR_STOPS[i + 1]
    if (progress >= a.at && progress <= b.at) {
      const t = (progress - a.at) / (b.at - a.at)
      return lerpColor(a.color, b.color, t)
    }
  }
  return COLOR_STOPS[COLOR_STOPS.length - 1].color
}

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const color = getProgressColor(progress)

  return (
    <div
      id="scroll-progress"
      style={{
        width: `${progress * 100}%`,
        background: `linear-gradient(90deg, #B76E79, ${color})`,
        boxShadow: `0 0 8px ${color}80`,
      }}
    />
  )
}
