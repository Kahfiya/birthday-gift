import React from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'

export default function LanguageToggle() {
  const { language, setLanguage } = useApp()
  const isID = language === 'id'

  return (
    <motion.button
      className="fixed top-4 right-20 z-50 flex items-center rounded-full overflow-hidden border border-rose-gold/30 shadow-lg"
      style={{ background: 'rgba(30,10,15,0.7)', backdropFilter: 'blur(12px)' }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setLanguage(isID ? 'en' : 'id')}
      aria-label={`Switch to ${isID ? 'English' : 'Indonesian'}`}
      title={`Switch to ${isID ? 'English' : 'Bahasa Indonesia'}`}
    >
      {/* ENG pill */}
      <motion.span
        className="px-3 py-1.5 text-xs font-heading font-bold transition-colors duration-300"
        animate={{
          color: !isID ? '#F7E7CE' : '#B76E7960',
          background: !isID ? 'linear-gradient(135deg,#B76E79,#800020)' : 'transparent',
        }}
        style={{ borderRadius: '9999px' }}
      >
        ENG
      </motion.span>

      {/* Divider */}
      <span className="text-rose-gold/30 text-xs select-none">|</span>

      {/* IND pill */}
      <motion.span
        className="px-3 py-1.5 text-xs font-heading font-bold transition-colors duration-300"
        animate={{
          color: isID ? '#F7E7CE' : '#B76E7960',
          background: isID ? 'linear-gradient(135deg,#B76E79,#800020)' : 'transparent',
        }}
        style={{ borderRadius: '9999px' }}
      >
        IND
      </motion.span>
    </motion.button>
  )
}
