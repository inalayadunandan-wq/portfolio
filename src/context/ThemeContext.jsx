import { createContext, useContext, useState, useEffect } from 'react'

export const ACCENTS = [
  { id: 'indigo',  label: 'Indigo',  color: '#6366F1' },
  { id: 'violet',  label: 'Violet',  color: '#7C3AED' },
  { id: 'orange',  label: 'Orange',  color: '#F97316' },
  { id: 'rose',    label: 'Rose',    color: '#F43F5E' },
  { id: 'emerald', label: 'Emerald', color: '#10B981' },
  { id: 'sky',     label: 'Sky',     color: '#0EA5E9' },
  { id: 'amber',   label: 'Amber',   color: '#D97706' },
]

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [mode,   setModeState]   = useState(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('theme-mode') || 'dark'
    return 'dark'
  })
  const [accent, setAccentState] = useState(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('theme-accent') || 'indigo'
    return 'indigo'
  })

  const applyMode = (m) => {
    const html = document.documentElement
    html.classList.remove('dark', 'light')
    html.classList.add(m)
    localStorage.setItem('theme-mode', m)
  }

  const applyAccent = (a) => {
    const html = document.documentElement
    ACCENTS.forEach(x => html.classList.remove(`accent-${x.id}`))
    html.classList.add(`accent-${a}`)
    localStorage.setItem('theme-accent', a)
  }

  useEffect(() => { applyMode(mode);   }, [mode])
  useEffect(() => { applyAccent(accent); }, [accent])

  // First mount
  useEffect(() => {
    applyMode(mode)
    applyAccent(accent)
  }, [])

  const setMode   = (m) => { setModeState(m);   applyMode(m)   }
  const setAccent = (a) => { setAccentState(a); applyAccent(a) }
  const toggleMode = () => setMode(mode === 'dark' ? 'light' : 'dark')

  return (
    <ThemeContext.Provider value={{ mode, accent, setMode, setAccent, toggleMode, ACCENTS }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
