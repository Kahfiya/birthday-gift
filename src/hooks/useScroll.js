import { useState, useEffect, useRef, useCallback } from 'react'

/**
 * Hook untuk tracking scroll position dan progress
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [scrollY, setScrollY] = useState(0)
  const [direction, setDirection] = useState('down') // 'up' | 'down'
  const lastScrollY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? currentY / docHeight : 0

      setScrollY(currentY)
      setProgress(Math.min(pct, 1))
      setDirection(currentY > lastScrollY.current ? 'down' : 'up')
      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return { progress, scrollY, direction }
}

/**
 * Hook untuk mendeteksi apakah elemen masuk viewport
 * @param {object} options - IntersectionObserver options
 * @param {boolean} once - Hanya trigger sekali
 */
export function useIntersection(options = {}, once = true) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setIsVisible(false)
        }
      },
      { threshold: 0.1, ...options }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [once])

  return { ref, isVisible }
}

/**
 * Hook untuk parallax effect berdasarkan scroll
 * @param {number} speed - Kecepatan parallax (0-1)
 */
export function useParallax(speed = 0.5) {
  const ref = useRef(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const centerY = rect.top + rect.height / 2
      const viewportCenter = window.innerHeight / 2
      setOffset((centerY - viewportCenter) * speed)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [speed])

  return { ref, offset }
}

/**
 * Hook untuk smooth scroll ke section
 */
export function useSmoothScroll() {
  const scrollTo = useCallback((target, offset = 0) => {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    if (!el) return

    const top = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }, [])

  return { scrollTo }
}
