import React, { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { X, Heart, ZoomIn, Download } from 'lucide-react'
import { config } from '../../config'
import { useApp } from '../../context/AppContext'
import { useTranslation } from '../../i18n/translations'

const FILTERS = ['all', 'dates', 'adventures', 'silly']

// Photo filter CSS classes
const PHOTO_FILTERS = [
  { id: 'none',    label: 'Normal',  style: {} },
  { id: 'vintage', label: 'Vintage', style: { filter: 'sepia(0.6) contrast(1.1) brightness(0.9) saturate(0.8)' } },
  { id: 'bw',      label: 'B&W',     style: { filter: 'grayscale(1) contrast(1.1)' } },
  { id: 'warm',    label: 'Warm',    style: { filter: 'saturate(1.4) hue-rotate(-10deg) brightness(1.05)' } },
  { id: 'cool',    label: 'Cool',    style: { filter: 'saturate(0.9) hue-rotate(20deg) brightness(1.05)' } },
]

function GalleryItem({ item, onClick, filterStyle }) {
  const [loaded, setLoaded] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const onMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -10
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 10
    setTilt({ x, y })
  }

  return (
    <div
      className="masonry-item relative group overflow-hidden rounded-xl cursor-pointer"
      onClick={() => onClick(item)}
      onMouseMove={onMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease',
      }}
    >
      {!loaded && (
        <div className="w-full h-40 bg-rose-gold/20 animate-pulse rounded-xl" />
      )}
      <img
        src={item.src}
        alt={item.caption}
        className={`w-full rounded-xl transition-all duration-500 group-hover:scale-105 group-hover:filter-none ${loaded ? 'opacity-100' : 'opacity-0 absolute'}`}
        style={{ ...filterStyle, filter: filterStyle.filter || 'grayscale(0.3)' }}
        onLoad={() => setLoaded(true)}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-end p-3">
        <div className="flex items-center gap-2 text-white flex-1">
          <Heart size={14} className="text-blush-pink" />
          <span className="text-xs font-body truncate">{item.caption}</span>
        </div>
        <ZoomIn size={16} className="text-white/80 flex-shrink-0" />
      </div>
    </div>
  )
}

export default function Gallery() {
  const { language } = useApp()
  const tr = useTranslation(language)
  const [filter, setFilter] = useState('all')
  const [photoFilter, setPhotoFilter] = useState('none')
  const [lightbox, setLightbox] = useState(null)
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true })

  const filtered = filter === 'all'
    ? config.gallery
    : config.gallery.filter(p => p.category === filter)

  const activeFilterStyle = PHOTO_FILTERS.find(f => f.id === photoFilter)?.style ?? {}

  const downloadPhoto = (src, caption) => {
    const a = document.createElement('a')
    a.href = src
    a.download = `${caption || 'photo'}.jpg`
    a.click()
  }

  return (
    <section className="py-24 px-4" id="gallery">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.div
          ref={titleRef}
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-cursive text-3xl text-blush-pink mb-2">{tr('gallery_cursive')}</p>
          <h2 className="font-heading text-5xl font-bold text-rose-gold">{tr('gallery_heading')}</h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-rose-gold to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {FILTERS.map(f => (
            <motion.button
              key={f}
              className={`px-5 py-2 rounded-full text-sm font-body font-medium capitalize transition-all ${
                filter === f
                  ? 'bg-rose-gold text-cream shadow-lg shadow-rose-gold/30'
                  : 'glass text-blush-pink hover:bg-rose-gold/20'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? tr('gallery_all')
                : f === 'dates' ? tr('gallery_dates')
                : f === 'adventures' ? tr('gallery_adventures')
                : tr('gallery_silly')}
            </motion.button>
          ))}
        </div>

        {/* Photo Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {PHOTO_FILTERS.map(f => (
            <motion.button
              key={f.id}
              className={`px-3 py-1 rounded-full text-xs font-body transition-all ${
                photoFilter === f.id
                  ? 'bg-burgundy text-cream'
                  : 'glass text-blush-pink/60 hover:text-blush-pink'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPhotoFilter(f.id)}
            >
              {f.label}
            </motion.button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div className="masonry-grid" layout>
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div
                key={item.src}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <GalleryItem item={item} onClick={setLightbox} filterStyle={activeFilterStyle} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="relative max-w-3xl w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                className="w-full rounded-2xl shadow-2xl"
                style={activeFilterStyle}
              />
              <p className="text-center text-blush-pink font-cursive text-2xl mt-4">{lightbox.caption}</p>
              <div className="absolute top-3 right-3 flex gap-2">
                <button
                  className="glass rounded-full p-2 text-white hover:text-blush-pink transition-colors"
                  onClick={() => downloadPhoto(lightbox.src, lightbox.caption)}
                  aria-label="Download photo"
                >
                  <Download size={16} />
                </button>
                <button
                  className="glass rounded-full p-2 text-white hover:text-blush-pink transition-colors"
                  onClick={() => setLightbox(null)}
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
