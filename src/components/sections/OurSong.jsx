import React, { useState, useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Play, Pause, SkipBack, Volume2, VolumeX } from 'lucide-react'
import { config } from '../../config'
import { useApp } from '../../context/AppContext'
import { useTranslation } from '../../i18n/translations'
import { getPlayer, isPlayerReady } from '../ui/AudioManager'

export default function OurSong() {
  const { language, musicPlaying, setMusicPlaying, musicMuted, setMusicMuted } = useApp()
  const tr = useTranslation(language)
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const titleRef = useRef(null)
  const rafRef = useRef(null)
  const inView = useInView(titleRef, { once: true })

  // Poll Howler player for progress
  useEffect(() => {
    const tick = () => {
      const p = getPlayer()
      if (p && isPlayerReady()) {
        const ct = p.seek() || 0
        const dur = p.duration() || 0
        setCurrentTime(ct)
        setDuration(dur)
        setProgress(dur ? (ct / dur) * 100 : 0)
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  const togglePlay = () => setMusicPlaying(!musicPlaying)

  const seek = (e) => {
    const p = getPlayer()
    if (!p || !isPlayerReady()) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = (e.clientX - rect.left) / rect.width
    p.seek(pct * p.duration())
  }

  const restart = () => {
    const p = getPlayer()
    if (!p || !isPlayerReady()) return
    p.seek(0)
    if (!musicPlaying) setMusicPlaying(true)
  }

  const fmt = (s) => {
    if (!s || isNaN(s)) return '0:00'
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <section className="py-24 px-4" id="our-song">
      <div className="max-w-2xl mx-auto">
        {/* Title */}
        <motion.div
          ref={titleRef}
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-cursive text-3xl text-blush-pink mb-2">{tr('song_cursive')}</p>
          <h2 className="font-heading text-5xl font-bold text-rose-gold">{tr('song_heading')}</h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-rose-gold to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Player Card */}
        <motion.div
          className="glass rounded-3xl p-8 shadow-2xl"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex flex-col md:flex-row items-center gap-8">

            {/* Album Art — vinyl disc */}
            <motion.div
              className="relative w-44 h-44 flex-shrink-0"
              animate={musicPlaying ? { rotate: 360 } : { rotate: 0 }}
              transition={musicPlaying ? { duration: 8, repeat: Infinity, ease: 'linear' } : { duration: 0.5 }}
            >
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-rose-gold/30 shadow-xl shadow-rose-gold/20">
                <img
                  src={config.song.albumArt}
                  alt="Album Art"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.parentElement.style.background = 'linear-gradient(135deg, #B76E79, #800020)'
                    e.target.parentElement.innerHTML = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:3rem">💕</div>'
                  }}
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-8 h-8 rounded-full bg-gray-900 border-2 border-rose-gold/30" />
              </div>
              {musicPlaying && (
                <div className="absolute inset-0 rounded-full animate-pulse-glow pointer-events-none" />
              )}
            </motion.div>

            {/* Controls */}
            <div className="flex-1 w-full">
              <h3 className="font-heading text-2xl text-rose-gold mb-1">{config.song.title}</h3>
              <p className="font-body text-sm text-blush-pink/70 mb-6">{config.song.artist}</p>

              {/* Progress bar */}
              <div
                className="relative h-2 bg-white/10 rounded-full cursor-pointer mb-2"
                onClick={seek}
                role="slider"
                aria-label="Song progress"
                aria-valuenow={Math.round(progress)}
              >
                <div
                  className="h-full rounded-full"
                  style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #B76E79, #FFB6C1)' }}
                />
                <div
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 text-rose-gold text-sm pointer-events-none"
                  style={{ left: `${Math.max(0, Math.min(100, progress))}%` }}
                >
                  ♥
                </div>
              </div>

              <div className="flex justify-between text-xs text-blush-pink/50 font-body mb-6">
                <span>{fmt(currentTime)}</span>
                <span>{fmt(duration)}</span>
              </div>

              {/* Playback buttons */}
              <div className="flex items-center justify-center gap-6">
                <motion.button
                  className="text-blush-pink/60 hover:text-blush-pink transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={restart}
                  aria-label="Restart"
                >
                  <SkipBack size={20} />
                </motion.button>

                <motion.button
                  className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-rose-gold/30"
                  style={{ background: 'linear-gradient(135deg, #B76E79, #800020)' }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={togglePlay}
                  aria-label={musicPlaying ? 'Pause' : 'Play'}
                >
                  {musicPlaying
                    ? <Pause size={22} className="text-white" />
                    : <Play size={22} className="text-white ml-0.5" />
                  }
                </motion.button>

                <motion.button
                  className="text-blush-pink/60 hover:text-blush-pink transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMusicMuted(!musicMuted)}
                  aria-label={musicMuted ? 'Unmute' : 'Mute'}
                >
                  {musicMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </motion.button>
              </div>

              {/* Equalizer bars when playing */}
              {musicPlaying && (
                <div className="flex justify-center items-end gap-1 mt-4 h-6">
                  {[1,2,3,4,5,6,7].map(i => (
                    <div
                      key={i}
                      className="eq-bar w-1"
                      style={{
                        '--duration': `${0.3 + i * 0.08}s`,
                        '--max-height': `${8 + (i % 3) * 6}px`,
                        height: '4px',
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Lyrics display */}
        {config.song.lyrics?.length > 0 && (
          <motion.div
            className="mt-6 glass rounded-2xl p-6 text-center min-h-[80px] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <LyricsDisplay currentTime={currentTime} lyrics={config.song.lyrics} playing={musicPlaying} />
          </motion.div>
        )}
      </div>
    </section>
  )
}

function LyricsDisplay({ currentTime, lyrics, playing }) {
  const activeLine = [...lyrics].reverse().find(l => currentTime >= l.time)
  return (
    <motion.p
      key={activeLine?.text}
      className="font-cursive text-xl text-blush-pink"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {playing
        ? (activeLine?.text || '🎵')
        : <span className="text-blush-pink/40 font-body text-sm">Play the song to see lyrics ♪</span>
      }
    </motion.p>
  )
}
