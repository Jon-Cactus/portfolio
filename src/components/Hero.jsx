import site from '../data/site.json'
import ExternalLink from './ExternalLink.jsx'
import Icon from './Icon.jsx'

// The first thing visitors see: your name, role and two buttons.

export default function Hero({ t }) {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-content">
          <p className="hero-greeting">{t(site.hero.greeting)}</p>
          <h1 id="hero-heading" className="hero-name">
            {t(site.person.name)}
          </h1>
          <p className="hero-role">{t(site.person.role)}</p>

          <div className="d-flex flex-wrap align-items-center gap-3 mt-4">
            <a className="btn btn-primary btn-lg" href="#projects">
              {t(site.hero.projectsButton)}
            </a>
            <a className="btn btn-outline-primary btn-lg" href="#contact">
              {t(site.hero.contactButton)}
            </a>
            <ExternalLink href={site.links.github} label="GitHub" className="icon-button" t={t}>
              <Icon name="github" />
            </ExternalLink>
            <ExternalLink href={site.links.linkedin} label="LinkedIn" className="icon-button" t={t}>
              <Icon name="linkedin" />
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  )
}
