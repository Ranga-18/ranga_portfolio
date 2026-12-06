import { useEffect, useState } from 'react'

export default function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') } catch { return null }
  })
  useEffect(() => {
    const root = document.documentElement
    if (theme) root.setAttribute('data-theme', theme)
  }, [theme])
  const toggle = () => {
    const isLight = theme
      ? theme === 'light'
      : window.matchMedia('(prefers-color-scheme: light)').matches
    const next = isLight ? 'dark' : 'light'
    setTheme(next)
    try { localStorage.setItem('theme', next) } catch { /* storage unavailable */ }
  }
  return toggle
}
