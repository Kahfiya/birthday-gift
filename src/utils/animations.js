import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── Framer Motion Variants ──────────────────────────────────

export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

export const fadeInDown = {
  hidden: { opacity: 0, y: -40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

export const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

export const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, type: 'spring', stiffness: 200 },
  },
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export const heartbeat = {
  animate: {
    scale: [1, 1.3, 1, 1.3, 1],
    transition: {
      duration: 1.2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

export const floatAnimation = {
  animate: {
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

export const sparkleAnimation = {
  animate: {
    scale: [1, 1.2, 0.8, 1],
    opacity: [1, 0.8, 0.6, 1],
    rotate: [0, 15, -15, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// ─── GSAP Animations ────────────────────────────────────────

/**
 * Animasi reveal teks dengan GSAP ScrollTrigger
 * @param {string|Element} target - CSS selector atau DOM element
 * @param {object} options - GSAP options
 */
export function gsapReveal(target, options = {}) {
  return gsap.fromTo(
    target,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: target,
        start: 'top 85%',
        end: 'bottom 15%',
        toggleActions: 'play none none reverse',
      },
      ...options,
    }
  )
}

/**
 * Animasi stagger untuk list items dengan GSAP
 * @param {string} parent - Parent selector
 * @param {string} children - Children selector
 */
export function gsapStagger(parent, children = '> *') {
  return gsap.fromTo(
    `${parent} ${children}`,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: parent,
        start: 'top 80%',
      },
    }
  )
}

/**
 * Animasi parallax dengan GSAP ScrollTrigger
 * @param {string|Element} target
 * @param {number} yPercent - Persentase pergerakan vertikal
 */
export function gsapParallax(target, yPercent = -30) {
  return gsap.to(target, {
    yPercent,
    ease: 'none',
    scrollTrigger: {
      trigger: target,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  })
}

/**
 * Animasi curtain wipe untuk page transition
 * @param {string|Element} curtain - Elemen curtain
 * @param {'in'|'out'} direction
 */
export function gsapCurtain(curtain, direction = 'in') {
  if (direction === 'in') {
    return gsap.fromTo(
      curtain,
      { scaleY: 1, transformOrigin: 'top' },
      { scaleY: 0, duration: 0.8, ease: 'power4.inOut' }
    )
  }
  return gsap.fromTo(
    curtain,
    { scaleY: 0, transformOrigin: 'bottom' },
    { scaleY: 1, duration: 0.8, ease: 'power4.inOut' }
  )
}

/**
 * Animasi typewriter dengan GSAP
 * @param {Element} el - Target element
 * @param {string} text - Teks yang akan diketik
 * @param {number} speed - Karakter per detik
 */
export function gsapTypewriter(el, text, speed = 30) {
  let i = 0
  el.textContent = ''
  return new Promise((resolve) => {
    const interval = setInterval(() => {
      el.textContent += text[i]
      i++
      if (i >= text.length) {
        clearInterval(interval)
        resolve()
      }
    }, 1000 / speed)
  })
}

// ─── CSS Transition Helpers ──────────────────────────────────

/**
 * Easing functions
 */
export const easings = {
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
}

/**
 * Generate random float animation delay
 * @param {number} max - Maksimum delay dalam detik
 */
export function randomDelay(max = 2) {
  return Math.random() * max
}

/**
 * Generate random float animation duration
 * @param {number} min
 * @param {number} max
 */
export function randomDuration(min = 2, max = 4) {
  return Math.random() * (max - min) + min
}
