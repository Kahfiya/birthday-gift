import React from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'
import { useTranslation } from '../../i18n/translations'
import { config } from '../../config'

export default function Footer() {
  const { language } = useApp()
  const tr = useTranslation(language)

  const shareToWhatsApp = () => {
    const msg = encodeURIComponent(
      'Halo [Nama Anda]! \u{1F60A}\nSaya lihat portfolio Anda dan sangat tertarik! Saya punya proyek yang kira-kira cocok dengan keahlian Anda.\n\nBolehkah saya tahu:\n\u2728 Availability Anda\n\u2728 Rate card / pricing\n\u2728 Proses kerja'
    )
    window.open(`https://wa.me/62895365540011?text=${msg}`, '_blank')
  }

  return (
    <footer className="py-16 px-4 border-t border-white/5">
      <div className="max-w-2xl mx-auto text-center">

        {/* Floating hearts */}
        <div className="flex justify-center gap-4 mb-8">
          {['\u{1F495}', '\u{1F338}', '\u2728', '\u{1F338}', '\u{1F495}'].map((e, i) => (
            <motion.span
              key={i}
              className="text-2xl"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            >
              {e}
            </motion.span>
          ))}
        </div>

        {/* WhatsApp button */}
        <div className="flex justify-center mb-10">
          <motion.button
            className="flex items-center gap-2 px-8 py-3 rounded-full text-white text-sm font-body font-semibold shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #25D366, #128C7E)',
              boxShadow: '0 0 20px rgba(37,211,102,0.3)',
            }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(37,211,102,0.5)' }}
            whileTap={{ scale: 0.95 }}
            onClick={shareToWhatsApp}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Pengen order webnya? chat WhatsApp {'\u{1F495}'}
          </motion.button>
        </div>

        {/* Made with love */}
        <motion.div
          className="flex items-center justify-center gap-2 text-blush-pink/60 font-body text-sm mb-4"
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {tr('footer_made')}{' '}
          <motion.span
            className="text-rose-gold text-lg"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {'\u2665'}
          </motion.span>{' '}
          {tr('footer_for')} {config.yourName}
        </motion.div>

        <p className="text-blush-pink/30 text-xs font-body">
          {new Date().getFullYear()} {tr('footer_year')}
        </p>

        <p className="mt-4 text-blush-pink/10 text-xs font-body hover:text-blush-pink/40 transition-colors select-none">
          {'\u2191 \u2191 \u2193 \u2193 \u2190 \u2192 \u2190 \u2192 B A'}
        </p>
      </div>
    </footer>
  )
}
