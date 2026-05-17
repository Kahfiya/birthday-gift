import React, { useRef, useState, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { config } from '../../config'
import { useApp } from '../../context/AppContext'
import { useTranslation } from '../../i18n/translations'

function TimelineCard({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const isLeft = index % 2 === 0

  return (
    <div
      ref={ref}
      className={`flex items-center gap-4 md:gap-8 ${isLeft ? 'flex-row' : 'flex-row-reverse'} mb-12`}
    >
      {/* Card */}
      <motion.div
        className="flex-1 glass rounded-2xl p-6 max-w-sm"
        initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        whileHover={{ scale: 1.02, rotateY: isLeft ? 2 : -2 }}
        style={{ transformPerspective: 800 }}
      >
        <div className="text-4xl mb-3">{item.emoji}</div>
        <p className="text-xs text-blush-pink/60 font-body mb-1 tracking-widest uppercase">{item.date}</p>
        <h3 className="font-heading text-xl text-rose-gold mb-2">{item.title}</h3>
        <p className="font-body text-sm text-champagne/80 leading-relaxed">{item.description}</p>
      </motion.div>

      {/* Center dot */}
      <motion.div
        className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl z-10 shadow-lg shadow-rose-gold/30"
        style={{ background: 'linear-gradient(135deg, #B76E79, #800020)' }}
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.3, type: 'spring' }}
      >
        {item.emoji}
      </motion.div>

      {/* Spacer */}
      <div className="flex-1 max-w-sm hidden md:block" />
    </div>
  )
}

export default function Timeline() {
  const { language } = useApp()
  const tr = useTranslation(language)
  const titleRef = useRef(null)
  const sectionRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  // Scroll progress through the section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section ref={sectionRef} className="py-24 px-4 relative overflow-hidden" id="timeline">

      {/* Animated vertical line */}
      <div className="absolute left-1/2 top-32 bottom-0 w-px bg-white/5 transform -translate-x-1/2 hidden md:block">
        <motion.div
          className="w-full rounded-full"
          style={{
            height: lineHeight,
            background: 'linear-gradient(to bottom, #B76E79, #FFB6C1, transparent)',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <motion.div
          ref={titleRef}
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-cursive text-3xl text-blush-pink mb-2">{tr('timeline_cursive')}</p>
          <h2 className="font-heading text-5xl font-bold text-rose-gold">{tr('timeline_heading')}</h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-rose-gold to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Timeline items */}
        {config.timeline.map((item, i) => (
          <TimelineCard key={i} item={item} index={i} />
        ))}
      </div>
    </section>
  )
}
