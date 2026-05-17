import React, { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import confetti from 'canvas-confetti'
import { config } from '../../config'
import { useApp } from '../../context/AppContext'
import { useTranslation } from '../../i18n/translations'

const RESULTS = [
  { min: 0, label_id: "Ayo buat lebih banyak kenangan!", label_en: "Let's make more memories!", emoji: '🌱', color: 'from-green-400 to-teal-500' },
  { min: 3, label_id: 'Pasangan Sempurna!',              label_en: 'Perfect Match!',             emoji: '💑', color: 'from-pink-400 to-rose-500' },
  { min: 5, label_id: 'Jiwa Kembar!',                    label_en: 'Soulmate!',                  emoji: '💕', color: 'from-rose-500 to-red-700' },
]

export default function Quiz() {
  const { language } = useApp()
  const tr = useTranslation(language)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selected, setSelected] = useState(null)
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true })
  const questions = config.quizQuestions
  const total = questions.length

  const currentQ = step >= 1 && step <= total ? questions[step - 1] : null
  const score = answers.length
  const result = [...RESULTS].reverse().find(r => score >= r.min) || RESULTS[0]
  const resultLabel = language === 'en' ? result.label_en : result.label_id

  const start = () => setStep(1)

  const answer = (opt) => {
    setSelected(opt)
    setTimeout(() => {
      setAnswers([...answers, opt])
      setSelected(null)
      if (step >= total) {
        setStep(total + 1)
        confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 }, colors: ['#B76E79', '#FFB6C1', '#F7E7CE'] })
      } else {
        setStep(step + 1)
      }
    }, 500)
  }

  const reset = () => { setStep(0); setAnswers([]); setSelected(null) }

  return (
    <section className="py-24 px-4" id="quiz">
      <div className="max-w-xl mx-auto">

        {/* Title */}
        <motion.div
          ref={titleRef}
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-cursive text-3xl text-blush-pink mb-2">{tr('quiz_cursive')}</p>
          <h2 className="font-heading text-5xl font-bold text-rose-gold">{tr('quiz_heading')}</h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-rose-gold to-transparent mx-auto mt-4" />
        </motion.div>

        <AnimatePresence mode="wait">

          {/* Intro */}
          {step === 0 && (
            <motion.div
              key="intro"
              className="glass rounded-3xl p-10 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <div className="text-6xl mb-6">💑</div>
              <h3 className="font-heading text-2xl text-rose-gold mb-3">{tr('quiz_intro_heading')}</h3>
              <p className="font-body text-blush-pink/70 mb-8">
                {tr('quiz_intro_sub').replace('fun questions', `${total} fun questions`).replace('pertanyaan seru', `${total} pertanyaan seru`)}
              </p>
              <motion.button
                className="px-8 py-3 rounded-full font-heading text-cream"
                style={{ background: 'linear-gradient(135deg, #B76E79, #800020)' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={start}
              >
                {tr('quiz_start')}
              </motion.button>
            </motion.div>
          )}

          {/* Question */}
          {currentQ && (
            <motion.div
              key={`q-${step}`}
              className="glass rounded-3xl p-8"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4 }}
            >
              {/* Progress bar */}
              <div className="flex gap-1.5 mb-6">
                {questions.map((_, i) => (
                  <div key={i} className={`flex-1 h-1.5 rounded-full transition-all ${i < step ? 'bg-rose-gold' : 'bg-white/10'}`} />
                ))}
              </div>

              <p className="text-xs text-blush-pink/50 font-body mb-2 uppercase tracking-widest">
                {language === 'en' ? `Question ${step} ${tr('quiz_question_of')} ${total}` : `Pertanyaan ${step} ${tr('quiz_question_of')} ${total}`}
              </p>
              <h3 className="font-heading text-xl text-rose-gold mb-6">{currentQ.question}</h3>

              <div className="grid grid-cols-1 gap-3">
                {currentQ.options.map((opt, i) => (
                  <motion.button
                    key={i}
                    className={`text-left px-5 py-3 rounded-xl font-body text-sm transition-all ${
                      selected === opt ? 'bg-rose-gold text-cream' : 'glass text-blush-pink hover:bg-rose-gold/20'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => answer(opt)}
                  >
                    {['A', 'B', 'C', 'D'][i]}. {opt}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Result */}
          {step === total + 1 && (
            <motion.div
              key="result"
              className={`rounded-3xl p-10 text-center bg-gradient-to-br ${result.color}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-7xl mb-4">{result.emoji}</div>
              <h3 className="font-heading text-4xl text-white mb-3">{resultLabel}</h3>
              <p className="font-body text-white/80 mb-8">{tr('quiz_result_sub')}</p>
              <motion.button
                className="px-6 py-2.5 rounded-full bg-white/20 text-white font-body text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={reset}
              >
                {tr('quiz_play_again')}
              </motion.button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </section>
  )
}
