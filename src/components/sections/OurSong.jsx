import React, { useState, useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Play, Pause, SkipBack, Volume2, VolumeX } from 'lucide-react'
import { config } from '../../config'
import { useApp } from '../../context/AppContext'
import { useTranslation } from '../../i18n/translations'

export default function OurSong() {
  const { language } = useApp()
  const tr = useTranslation(language)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [muted, setMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const audioRef = useRef(null)
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true })

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
      setProgress((audio.currentTime / audio.duration) * 100 || 0)
    }
    const onLoaded = () => setDuration(audio.duration)
    const onEnded = () => setPlaying(false)
    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('loadedmetadata', onLoaded)
    audio.addEventListener('ended', onEnded)
    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('loadedmetadata', onLoaded)
      audio.removeEventListener('ended', onEnded)
    }
  }, [])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) { audio.pause() } else { audio.play() }
    setPlaying(!playing)
  }

  const seek = (e) => {
    const audio = audioRef.current
    if (!audio) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = (e.clientX - rect.left) / rect.width
    audio.currentTime = pct * audio.duration
  }

  const restart = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    audio.play()
    setPlaying(true)
  }

  const fmt = (s) => {
    if (!s || isNaN(s)) return '0:00'
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <section className="py-24 px-4" id="our-song">
      <audio ref={audioRef} src={config.song.src} muted={muted} preload="metadata" />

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
              animate={playing ? { rotate: 360 } : { rotate: 0 }}
              transition={playing ? { duration: 8, repeat: Infinity, ease: 'linear' } : { duration: 0.5 }}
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
              {/* Vinyl center hole */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-8 h-8 rounded-full bg-gray-900 border-2 border-rose-gold/30" />
              </div>
              {/* Glow ring when playing */}
              {playing && (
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
                {/* Heart scrubber */}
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
                  aria-label={playing ? 'Pause' : 'Play'}
                >
                  {playing
                    ? <Pause size={22} className="text-white" />
                    : <Play size={22} className="text-white ml-0.5" />
                  }
                </motion.button>

                <motion.button
                  className="text-blush-pink/60 hover:text-blush-pink transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMuted(!muted)}
                  aria-label={muted ? 'Unmute' : 'Mute'}
                >
                  {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </motion.button>
              </div>

              {/* Equalizer bars when playing */}
              {playing && (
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
            <LyricsDisplay currentTime={currentTime} lyrics={config.song.lyrics} playing={playing} />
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