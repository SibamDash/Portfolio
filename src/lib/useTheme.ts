import { useCallback, useEffect, useState } from 'react'

type Theme = 'dark' | 'light'

function readTheme(): Theme {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'light' ? '#f6f4ed' : '#08090a')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage blocked — the in-memory theme still applies */
    }
  }, [theme])

  const toggle = useCallback(() => {
    const next = (current: Theme): Theme => (current === 'dark' ? 'light' : 'dark')
    const doc = document as Document & { startViewTransition?: (update: () => void) => void }
    if (doc.startViewTransition) {
      doc.startViewTransition(() => setTheme(next))
    } else {
      setTheme(next)
    }
  }, [])

  return { theme, toggle }
}
