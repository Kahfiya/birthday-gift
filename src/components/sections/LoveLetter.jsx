import React, { useState, useRef, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Printer, Share2, Mic, Download, Play, Square } from 'lucide-react'
import { config } from '../../config'
import { useApp } from '../../context/AppContext'
import { useTranslation } from '../../i18n/translations'
import FloatingFlowers from '../flowers/FloatingFlowers'

export default function LoveLetter() {
  const { language } = useApp()
  const tr = useTranslation(language)
  const [typed, setTyped] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [recording, setRecording] = useState(false)
  const [audioBlob, setAudioBlob] = useState(null)
  const [playing, setPlaying] = useState(false)
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-100px' })
  const fullText = config.loveLetter
  const mediaRecorderRef = useRef(null)
  const chunksRef = useRef([])
  const audioRef = useRef(null)

  // Typewriter effect
  useEffect(() => {
    if (!inView || isTyping) return
    setIsTyping(true)
    let i = 0
    const interval = setInterval(() => {
      setTyped(fullText.slice(0, i + 1))
      i++
      if (i >= fullText.length) clearInterval(interval)
    }, 28)
    return () => clearInterval(interval)
  }, [inView, fullText])

  // Voice recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      chunksRef.current = []
      const mr = new MediaRecorder(stream)
      mediaRecorderRef.current = mr
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data) }
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        setAudioBlob(blob)
        stream.getTracks().forEach(t => t.stop())
      }
      mr.start()
      setRecording(true)
    } catch {
      alert('Microphone access denied.')
    }
  }

  const stopRecording = () => {
    mediaRecorderRef.current?.stop()
    setRecording(false)
  }

  const playRecording = () => {
    if (!audioBlob) return
    const url = URL.createObjectURL(audioBlob)
    if (audioRef.current) {
      audioRef.current.src = url
      audioRef.current.play()
      setPlaying(true)
      audioRef.current.onended = () => setPlaying(false)
    }
  }

  const downloadRecording = () => {
    if (!audioBlob) return
    const url = URL.createObjectURL(audioBlob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'voice-message.webm'
    a.click()
  }

  const handlePrint = () => window.print()

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: 'A Love Letter', text: fullText })
    } else {
      await navigator.clipboard.writeText(fullText)
      alert('Copied to clipboard!')
    }
  }

  const handleDownloadPDF = () => {
    const win = window.open('', '_blank')
    if (!win) return
    win.document.write(`<!DOCTYPE html><html><head>
      <title>Love Letter</title>
      <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:ital@0;1&display=swap" rel="stylesheet">
      <style>
        body{font-family:'Playfair Display',serif;background:#f5e6c8;padding:60px;max-width:700px;margin:auto;color:#3a2a1a;line-height:1.9}
        h1{font-family:'Great Vibes',cursive;font-size:3rem;color:#B76E79;text-align:center;margin-bottom:2rem}
        pre{white-space:pre-wrap;font-family:'Playfair Display',serif;font-size:1.1rem}
        .seal{text-align:right;font-size:2rem;margin-top:2rem}
      </style></head><body>
      <h1>Happy Birthday, ${config.yourName}</h1>
      <pre>${fullText}</pre>
      <div class="seal">💕</div>
      <script>window.onload=()=>{window.print();window.close()}</script>
    </body></html>`)
    win.document.close()
  }

  return (
    <section ref={sectionRef} className="py-24 px-4" id="love-letter">
      <audio ref={audioRef} className="hidden" />
      <div className="max-w-3xl mx-auto">

        {/* Title */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-cursive text-3xl text-blush-pink mb-2">{tr('letter_cursive')}</p>
          <h2 className="font-heading text-5xl font-bold text-rose-gold">{tr('letter_heading')}</h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-rose-gold to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Vintage Paper */}
        <motion.div
          className="vintage-paper rounded-2xl p-8 md:p-12 relative shadow-2xl"
          initial={{ opacity: 0, y: 40, rotateX: 10 }}
          animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ transformPerspective: 1000 }}
        >
          {/* Decorative corners */}
          {['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'].map((pos, i) => (
            <div key={i} className={`absolute ${pos} text-rose-gold/30 text-xl select-none`}>✦</div>
          ))}

          {/* Letter text */}
          <div className="font-body text-gray-800 leading-relaxed text-base md:text-lg whitespace-pre-line min-h-[300px]">
            {typed}
            {typed.length < fullText.length && (
              <span className="border-r-2 border-rose-gold animate-blink ml-0.5">&nbsp;</span>
            )}
          </div>

          {/* Wax seal */}
          <div className="flex justify-end mt-8">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-lg"
              style={{ background: 'radial-gradient(circle, #B76E79, #800020)' }}
            >
              💕
            </div>
          </div>
        </motion.div>

        {/* ── Action buttons ── */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mt-8"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <motion.button
            className="flex items-center gap-2 glass px-5 py-2.5 rounded-full text-blush-pink text-sm font-body"
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={handlePrint}
          >
            <Printer size={16} /> {tr('letter_print')}
          </motion.button>

          <motion.button
            className="flex items-center gap-2 glass px-5 py-2.5 rounded-full text-blush-pink text-sm font-body"
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={handleShare}
          >
            <Share2 size={16} /> {tr('letter_share')}
          </motion.button>

          <motion.button
            className="flex items-center gap-2 glass px-5 py-2.5 rounded-full text-blush-pink text-sm font-body"
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={handleDownloadPDF}
          >
            <Download size={16} /> PDF
          </motion.button>

          {/* Voice recording */}
          <motion.button
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-body transition-colors ${
              recording ? 'bg-red-500 text-white animate-pulse' : 'glass text-blush-pink'
            }`}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={recording ? stopRecording : startRecording}
          >
            {recording ? <Square size={16} /> : <Mic size={16} />}
            {recording ? tr('letter_stop') : tr('letter_voice')}
          </motion.button>

          {/* Playback */}
          {audioBlob && !recording && (
            <>
              <motion.button
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-body ${
                  playing ? 'bg-rose-gold text-cream' : 'glass text-blush-pink'
                }`}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={playRecording}
              >
                <Play size={16} /> Play
              </motion.button>
              <motion.button
                className="flex items-center gap-2 glass px-5 py-2.5 rounded-full text-blush-pink text-sm font-body"
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={downloadRecording}
              >
                <Download size={16} /> Save Voice
              </motion.button>
            </>
          )}
        </motion.div>

        {/* ── Floating Flowers — draggable, popup shows ABOVE ── */}
        <AnimatePresence>
          {inView && (
            <motion.div
              className="mt-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
            >
              <p className="text-center text-xs text-blush-pink/50 font-body mb-3">
                ✨ Klik atau geser bunga untuk pesan cinta
              </p>
              {/* overflow-visible so popup can appear above container */}
              <div
                className="rounded-2xl glass p-2"
                style={{ overflow: 'visible', position: 'relative' }}
              >
                <FloatingFlowers count={8} containerHeight={150} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  )
}
