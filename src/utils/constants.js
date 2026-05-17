// ─── Color Palette ───────────────────────────────────────────
export const COLORS = {
  roseGold: '#B76E79',
  blushPink: '#FFB6C1',
  champagne: '#F7E7CE',
  burgundy: '#800020',
  cream: '#FFFDD0',
  darkBg: '#0d0508',
  darkBgLight: '#1a0a0f',
}

// ─── Gradient Presets ────────────────────────────────────────
export const GRADIENTS = {
  romantic: `linear-gradient(135deg, ${COLORS.roseGold}, ${COLORS.burgundy})`,
  soft: `linear-gradient(135deg, ${COLORS.blushPink}, ${COLORS.roseGold})`,
  champagne: `linear-gradient(135deg, ${COLORS.champagne}, ${COLORS.blushPink})`,
  dark: `linear-gradient(135deg, ${COLORS.darkBgLight}, ${COLORS.darkBg})`,
  mesh: `
    radial-gradient(ellipse at 20% 50%, rgba(183,110,121,0.3) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 20%, rgba(255,182,193,0.2) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 80%, rgba(128,0,32,0.2) 0%, transparent 50%),
    #0d0508
  `,
}

// ─── Breakpoints ─────────────────────────────────────────────
export const BREAKPOINTS = {
  mobile: 320,
  tablet: 768,
  desktop: 1024,
  wide: 1440,
}

// ─── Animation Durations ─────────────────────────────────────
export const DURATIONS = {
  fast: 0.2,
  normal: 0.5,
  slow: 0.8,
  verySlow: 1.2,
}

// ─── Z-Index Layers ──────────────────────────────────────────
export const Z_INDEX = {
  background: 0,
  content: 10,
  overlay: 100,
  modal: 1000,
  cursor: 9999,
  preloader: 99999,
}

// ─── Section IDs ─────────────────────────────────────────────
export const SECTION_IDS = {
  hero: 'hero',
  timeline: 'timeline',
  gallery: 'gallery',
  loveLetter: 'love-letter',
  loveReasons: 'love-reasons',
  ourSong: 'our-song',
  quiz: 'quiz',
  giftBox: 'gift-box',
  countdown: 'countdown',
  wishMaking: 'wish-making',
  guestbook: 'guestbook',
}

// ─── Particle Config ─────────────────────────────────────────
export const PARTICLE_CONFIG = {
  desktop: {
    count: 60,
    size: { min: 8, max: 24 },
    speed: { min: 0.5, max: 2 },
  },
  mobile: {
    count: 25,
    size: { min: 6, max: 16 },
    speed: { min: 0.3, max: 1.5 },
  },
}

// ─── Confetti Colors ─────────────────────────────────────────
export const CONFETTI_COLORS = [
  COLORS.roseGold,
  COLORS.blushPink,
  COLORS.champagne,
  COLORS.burgundy,
  '#ff9eb5',
  '#ffffff',
]

// ─── Emoji Sets ──────────────────────────────────────────────
export const EMOJIS = {
  hearts: ['💕', '💖', '💗', '💓', '💞', '❤️', '🩷'],
  sparkles: ['✨', '⭐', '🌟', '💫', '🌸'],
  romantic: ['🌹', '🌷', '💐', '🕯️', '🥂'],
  celebration: ['🎉', '🎊', '🎈', '🎂', '🎁'],
}

// ─── Local Storage Keys ──────────────────────────────────────
export const STORAGE_KEYS = {
  guestbook: 'birthday-guestbook',
  theme: 'birthday-theme',
  language: 'birthday-language',
  wishMade: 'birthday-wish-made',
}

// ─── Audio Files ─────────────────────────────────────────────
export const AUDIO_FILES = {
  bgMusic: '/audio/song.mp3',
  heartbeat: '/audio/heartbeat.mp3',
  click: '/audio/click.mp3',
  confetti: '/audio/confetti.mp3',
  candleBlow: '/audio/candle-blow.mp3',
  giftOpen: '/audio/gift-open.mp3',
  pageFlip: '/audio/page-flip.mp3',
}

// ─── Font Families ───────────────────────────────────────────
export const FONTS = {
  heading: '"Playfair Display", serif',
  cursive: '"Great Vibes", cursive',
  body: '"Inter", sans-serif',
}

// ─── Konami Code Sequence ────────────────────────────────────
export const KONAMI_CODE = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]
// ↑ ↑ ↓ ↓ ← → ← → B A
