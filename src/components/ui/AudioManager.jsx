import { useEffect, useRef } from 'react'
import { useApp } from '../../context/AppContext'
import { config } from '../../config'

// ─── Singleton audio state ────────────────────────────────────
let player = null          // Howl instance
let playerReady = false    // true once Howl loaded the file
let pendingPlay = false    // play was requested before ready

// ─── Init player ─────────────────────────────────────────────
async function createPlayer(src) {
  if (player) return  // already created

  let HowlClass
  try {
    const mod = await import('howler')
    HowlClass = mod.Howl
  } catch (e) {
    console.warn('[Audio] Howler load failed:', e)
    return
  }

  player = new HowlClass({
    src: [src],
    loop: true,
    volume: 0.5,
    html5: true,
    onload: () => {
      playerReady = true
      if (pendingPlay) {
        player.play()
        pendingPlay = false
      }
    },
    onloaderror: (id, err) => {
      console.warn('[Audio] Load error:', err)
      player = null
    },
    onplayerror: (id, err) => {
      // Browser blocked autoplay — try unlock on next user gesture
      console.warn('[Audio] Play error (autoplay blocked?):', err)
      player?.once('unlock', () => { player?.play() })
    },
  })
}

// ─── Play / Pause ─────────────────────────────────────────────
function playMusic() {
  if (!player) return
  if (!playerReady) {
    pendingPlay = true
    return
  }
  if (!player.playing()) {
    player.play()
    player.fade(player.volume(), 0.5, 800)
  }
}

function pauseMusic() {
  pendingPlay = false
  if (!player || !playerReady) return
  player.fade(player.volume(), 0, 600)
  setTimeout(() => { try { player?.pause() } catch {} }, 650)
}

// ─── Component ───────────────────────────────────────────────
export default function AudioManager() {
  const { musicPlaying } = useApp()
  const initialized = useRef(false)

  // Init once on mount
  useEffect(() => {
    if (initialized.current) return
    initialized.current = true
    const src = config.song?.src
    if (src) {
      // Small delay so it doesn't block first paint
      setTimeout(() => createPlayer(src), 800)
    }
  }, [])

  // React to play/pause toggle
  useEffect(() => {
    if (musicPlaying) {
      playMusic()
    } else {
      pauseMusic()
    }
  }, [musicPlaying])

  return null
}
