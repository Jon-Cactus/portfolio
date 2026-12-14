import { useEffect, useState } from 'react'

// Light/dark mode. The visitor's choice is saved in localStorage, so it is
// remembered next time. (index.html also reads it before the page draws,
// so the page doesn't flash the wrong colours while loading.)

const STORAGE_KEY = 'theme'
const DEFAULT_THEME = 'dark'

function loadTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : DEFAULT_THEME
  } catch {
    // Some browsers block localStorage (e.g. strict private browsing)
    return DEFAULT_THEME
  }
}

export default function useTheme() {
  const [theme, setTheme] = useState(loadTheme)

  // Bootstrap reads data-bs-theme on <html> to choose light or dark colours
  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme)
  }, [theme])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Not saved, but the switch still works for this visit
    }
  }

  return { theme, toggleTheme }
}
