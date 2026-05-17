import { useRef, useCallback, useEffect } from 'react'
import { Howl } from 'howler'

// Singleton audio instances
const audioInstances = {}

/**
 * Hook untuk mengelola audio dengan Howler.js
 * @param {string} key - Unique key untuk instance audio
 * @param {string} src - Path ke file audio
 * @param {object} options - Howler options (loop, volume, dll)
 */
export function useAudio(key, src, options = {}) {
  const howlRef = useRef(null)

  useEffect(() => {
    if (!src) return

    // Reuse instance jika sudah ada
    if (!audioInstances[key]) {
      audioInstances[key] = new Howl({
        src: [src],
        volume: 0.5,
        html5: true,
        ...options,
      })
    }
    howlRef.current = audioInstances[key]

    return () => {
      // Jangan destroy saat unmount agar bisa di-reuse
    }
  }, [key, src])

  const play = useCallback(() => {
    howlRef.current?.play()
  }, [])

  const pause = useCallback(() => {
    howlRef.current?.pause()
  }, [])

  const stop = useCallback(() => {
    howlRef.current?.stop()
  }, [])

  const fadeIn = useCallback((duration = 1000, targetVolume = 0.5) => {
    if (!howlRef.current) return
    howlRef.current.volume(0)
    howlRef.current.play()
    howlRef.current.fade(0, targetVolume, duration)
  }, [])

  const fadeOut = useCallback((duration = 1000) => {
    if (!howlRef.current) return
    const currentVol = howlRef.current.volume()
    howlRef.current.fade(currentVol, 0, duration)
    setTimeout(() => howlRef.current?.pause(), duration)
  }, [])

  const setVolume = useCallback((vol) => {
    howlRef.current?.volume(vol)
  }, [])

  const isPlaying = useCallback(() => {
    return howlRef.current?.playing() ?? false
  }, [])

  return { play, pause, stop, fadeIn, fadeOut, setVolume, isPlaying, howl: howlRef }
}

/**
 * Hook khusus untuk sound effects (one-shot)
 * @param {object} sfxMap - { name: src } mapping
 */
export function useSFX(sfxMap = {}) {
  const sfxRef = useRef({})

  useEffect(() => {
    Object.entries(sfxMap).forEach(([name, src]) => {
      if (!sfxRef.current[name]) {
        sfxRef.current[name] = new Howl({
          src: [src],
          volume: 0.6,
          preload: true,
        })
      }
    })
  }, [])

  const play = useCallback((name) => {
    sfxRef.current[name]?.play()
  }, [])

  return { play }
}
