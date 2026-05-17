import React, { useEffect, useState } from 'react'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

export default function ParticleBackground() {
  const [init, setInit] = useState(false)

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    })
      .then(() => setInit(true))
      .catch((err) => console.warn('Particles init failed:', err))
  }, [])

  if (!init) return null

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  return (
    <Particles
      id="tsparticles"
      className="fixed inset-0 pointer-events-none z-0"
      options={{
        fullScreen: false,
        background: { color: { value: 'transparent' } },
        fpsLimit: 60,
        particles: {
          number: {
            value: isMobile ? 18 : 40,
            density: { enable: true, area: 900 },
          },
          color: {
            value: ['#B76E79', '#FFB6C1', '#F7E7CE', '#ffffff'],
          },
          shape: {
            type: 'char',
            options: {
              char: {
                value: ['♥', '✦', '✿', '❋'],
                font: 'Arial',
                style: '',
                weight: '400',
                fill: true,
              },
            },
          },
          opacity: {
            value: { min: 0.06, max: 0.35 },
            animation: {
              enable: true,
              speed: 0.4,
              sync: false,
            },
          },
          size: {
            value: { min: 6, max: isMobile ? 12 : 16 },
          },
          move: {
            enable: true,
            speed: { min: 0.2, max: 0.7 },
            direction: 'none',
            random: true,
            straight: false,
            outModes: { default: 'out' },
          },
          rotate: {
            value: { min: 0, max: 360 },
            animation: { enable: true, speed: 2, sync: false },
          },
        },
        detectRetina: true,
        interactivity: {
          events: {
            onHover: { enable: !isMobile, mode: 'repulse' },
          },
          modes: {
            repulse: { distance: 80, duration: 0.4 },
          },
        },
      }}
    />
  )
}
