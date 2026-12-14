import { useEffect, useState } from 'react'

// English / Japanese. The visitor's choice is saved in localStorage,
// so it is remembered next time.

const STORAGE_KEY = 'lang'
const DEFAULT_LANGUAGE = 'en'

function loadLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'en' || saved === 'ja' ? saved : DEFAULT_LANGUAGE
  } catch {
    // Some browsers block localStorage (e.g. strict private browsing)
    return DEFAULT_LANGUAGE
  }
}

export default function useLanguage() {
  const [lang, setLangState] = useState(loadLanguage)

  // <html lang="..."> tells screen readers which language to speak,
  // and lets the CSS pick Japanese fonts
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  function setLang(next) {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Not saved, but the switch still works for this visit
    }
  }

  // t() picks the right language from text written as { "en": "...", "ja": "..." }.
  // If the Japanese is missing it shows the English. Plain text such as
  // "React" is the same in both languages, so it is returned unchanged.
  function t(text) {
    if (text && typeof text === 'object') {
      return text[lang] || text.en
    }
    return text
  }

  return { lang, setLang, t }
}
