import { useEffect, useState } from 'react'

export default function useTyped(text) {
  const [out, setOut] = useState('')
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOut(text)
      return
    }
    let i = 0
    let timer
    const tick = () => {
      setOut(text.slice(0, ++i))
      if (i < text.length) timer = setTimeout(tick, 45)
    }
    tick()
    return () => clearTimeout(timer)
  }, [text])
  return out
}
