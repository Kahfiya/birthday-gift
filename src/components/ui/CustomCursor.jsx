import React, { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [hovering, setHovering] = useState(false)
  const pos = useRef({ x: -100, y: -100 })
  const ringPos = useRef({ x: -100, y: -100 })
  const trailThrottle = useRef(0)

  useEffect(() => {
    // Hide on touch devices
    if ('ontouchstart' in window) return

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`
        dotRef.current.style.top = `${e.clientY}px`
      }
      spawnHeart(e.clientX, e.clientY)
    }

    const onOver = (e) => {
      if (e.target?.closest?.('a, button, [role="button"], input, textarea, select, label')) {
        setHovering(true)
      } else {
        setHovering(false)
      }
    }

    document.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })

    // Smooth ring follow
    let rafId
    const followRing = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12
      if (ringRef.current) {
        ringRef.current.style.left = `${ringPos.current.x}px`
        ringRef.current.style.top = `${ringPos.current.y}px`
      }
      rafId = requestAnimationFrame(followRing)
    }
    rafId = requestAnimationFrame(followRing)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(rafId)
    }
  }, [])

  const spawnHeart = (x, y) => {
    trailThrottle.current++
    if (trailThrottle.current % 10 !== 0) return
    try {
      const el = document.createElement('div')
      el.className = 'heart-trail'
      el.style.cssText = `left:${x}px;top:${y}px;font-size:${Math.random() * 10 + 8}px;color:hsl(${Math.random() * 30 + 340},70%,70%)`
      el.innerHTML = '♥'
      document.body.appendChild(el)
      setTimeout(() => el.remove(), 1000)
    } catch {}
  }

  // Don't render on touch devices
  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null

  return (
    <>
      <div ref={dotRef} className={`cursor-dot ${hovering ? 'hovering' : ''}`} />
      <div ref={ringRef} className={`cursor-ring ${hovering ? 'hovering' : ''}`} />
    </>
  )
}
