import { useEffect, useState } from 'react'
import site from '../data/site.json'
import Icon from './Icon.jsx'

// The bar at the top: your name, links to each section, the EN / 日本語
// switch and the light/dark toggle. On phones the links fold into a menu.
// The menu is opened and closed with React state, so Bootstrap's JavaScript isn't needed.

export default function Navbar({ sections, activeSection, lang, setLang, theme, toggleTheme, t }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const ui = site.ui

  function closeMenu() {
    setMenuOpen(false)
  }

  // Close the phone menu with the Escape key
  useEffect(() => {
    if (!menuOpen) return

    function handleKey(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [menuOpen])

  return (
    <header className="site-header sticky-top">
      <nav className="navbar navbar-expand-lg" aria-label={t(ui.navLabel)}>
        <div className="container">
          {/* On phones only the cactus logo shows, so the switches fit. The name
              is still there for screen readers (see .brand-name in main.css). */}
          <a className="navbar-brand d-flex align-items-center gap-2" href="#top" onClick={closeMenu}>
            <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="30" height="30" />
            <span className="brand-name">{t(site.person.name)}</span>
          </a>

          {/* Language and theme switches: always visible, and last on wide screens */}
          <div className="d-flex align-items-center gap-2 ms-auto ms-lg-3 order-lg-last">
            <div className="btn-group btn-group-sm" role="group" aria-label={t(ui.languageLabel)}>
              <button
                type="button"
                lang="en"
                className={`btn btn-outline-primary ${lang === 'en' ? 'active' : ''}`}
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                lang="ja"
                className={`btn btn-outline-primary ${lang === 'ja' ? 'active' : ''}`}
                aria-pressed={lang === 'ja'}
                onClick={() => setLang('ja')}
              >
                日本語
              </button>
            </div>

            <button
              type="button"
              className="btn btn-sm btn-outline-primary"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t(ui.themeToLight) : t(ui.themeToDark)}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
            </button>
          </div>

          <button
            type="button"
            className="navbar-toggler ms-2"
            aria-controls="site-menu"
            aria-expanded={menuOpen}
            aria-label={t(ui.menuToggle)}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>

          <div id="site-menu" className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav ms-auto">
              {sections.map((id) => (
                <li className="nav-item" key={id}>
                  <a
                    className={`nav-link ${activeSection === id ? 'active' : ''}`}
                    aria-current={activeSection === id ? 'true' : undefined}
                    href={`#${id}`}
                    onClick={closeMenu}
                  >
                    {t(ui.nav[id])}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}
