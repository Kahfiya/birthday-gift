/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'rose-gold': '#B76E79',
        'blush-pink': '#FFB6C1',
        'champagne': '#F7E7CE',
        'burgundy': '#800020',
        'cream': '#FFFDD0',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        cursive: ['"Great Vibes"', 'cursive'],
        body: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'heartbeat': 'heartbeat 1.2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'sparkle': 'sparkle 2s ease-in-out infinite',
        'typewriter': 'typewriter 4s steps(40) forwards',
        'blink': 'blink 0.75s step-end infinite',
        'flip': 'flip 0.6s ease-in-out',
        'candle-flicker': 'candle-flicker 0.5s ease-in-out infinite alternate',
      },
      keyframes: {
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.3)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.3)' },
          '70%': { transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(0.8)' },
        },
        typewriter: {
          from: { width: '0' },
          to: { width: '100%' },
        },
        blink: {
          '0%, 100%': { borderColor: 'transparent' },
          '50%': { borderColor: 'currentColor' },
        },
        flip: {
          '0%': { transform: 'rotateX(0deg)' },
          '100%': { transform: 'rotateX(-90deg)' },
        },
        'candle-flicker': {
          '0%': { transform: 'scaleX(1) scaleY(1)', opacity: '1' },
          '100%': { transform: 'scaleX(0.9) scaleY(1.1)', opacity: '0.85' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
