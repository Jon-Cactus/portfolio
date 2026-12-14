import { useEffect } from 'react'
import site from './data/site.json'
import useActiveSection from './hooks/useActiveSection.js'
import useLanguage from './hooks/useLanguage.js'
import useTheme from './hooks/useTheme.js'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

// The sections the navbar links to, in page order. Each one is the `id`
// of a <section> on the page, and its nav label is in site.json → ui.nav.
const SECTIONS = ['about', 'projects', 'skills', 'experience', 'contact']

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const { lang, setLang, t } = useLanguage()
  const activeSection = useActiveSection(SECTIONS)

  // Show the page title in the chosen language in the browser tab
  useEffect(() => {
    document.title = site.meta.title[lang] || site.meta.title.en
  }, [lang])

  return (
    <>
      <a className="skip-link" href="#main">
        {t(site.ui.skipLink)}
      </a>

      <Navbar
        sections={SECTIONS}
        activeSection={activeSection}
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={toggleTheme}
        t={t}
      />

      <main id="main">
        <Hero t={t} />
        <About t={t} />
        <Projects t={t} />
        <Skills t={t} />
        <Experience t={t} />
        <Contact t={t} />
      </main>

      <Footer t={t} />
    </>
  )
}
