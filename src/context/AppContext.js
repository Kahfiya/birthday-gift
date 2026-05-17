import { createContext, useContext } from 'react'

export const AppContext = createContext({
  theme: 'dark',
  setTheme: () => {},
  language: 'id',
  setLanguage: () => {},
  musicPlaying: false,
  setMusicPlaying: () => {},
  musicMuted: false,
  setMusicMuted: () => {},
  lenis: null,
})

export const useApp = () => useContext(AppContext)
