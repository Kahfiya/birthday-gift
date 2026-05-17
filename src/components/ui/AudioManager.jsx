import { useEffect, useRef } from 'react'
import { useApp } from '../../context/AppContext'
import { config } from '../../config'

// ─── Singleton audio state ────────────────────────────────────
let player = null
let playerReady = false
let pendingPlay = false

// ─── Expose player for OurSong ───────────────────────────────
export function getPlayer() { return player }
export function isPlayerReady() { return playerReady }

// ─── Init player ─────────────────────────────────────────────
async function createPlayer(src) {
  if (player) return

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
      console.warn('[Audio] Play error (autoplay blocked?):', err)
      player?.once('unlock', () => { player?.play() })
    },
  })
}

function playMusic() {
  if (!player) return
  if (!playerReady) { pendingPlay = true; return }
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
  const { musicPlaying, musicMuted } = useApp()
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true
    const src = config.song?.src
    if (src) setTimeout(() => createPlayer(src), 800)
  }, [])

  useEffect(() => {
    if (musicPlaying) playMusic()
    else pauseMusic()
  }, [musicPlaying])

  useEffect(() => {
    if (!player || !playerReady) return
    player.mute(musicMuted)
  }, [musicMuted])

  return null
}
