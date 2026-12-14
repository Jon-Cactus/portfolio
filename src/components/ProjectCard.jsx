import site from '../data/site.json'
import ExternalLink from './ExternalLink.jsx'
import Icon from './Icon.jsx'

// The order the link buttons appear in. A link is only shown if it has a URL
// in projects.json, so leave "live" or "video" as "" to hide that button.
const LINK_TYPES = ['live', 'video', 'code']

// Images live in public/. BASE_URL is the `base` from vite.config.js
// (e.g. "/portfolio/"), so the image path works once the site is deployed.
function imageUrl(path) {
  if (path.startsWith('http')) return path
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}

export default function ProjectCard({ project, t }) {
  const title = t(project.title)
  const links = project.links || {}
  const linkTypes = LINK_TYPES.filter((type) => links[type])

  return (
    <article className="card project-card h-100">
      <img
        className="card-img-top project-image"
        src={imageUrl(project.image)}
        alt={t(project.imageAlt)}
        width="1200"
        height="750"
        loading="lazy"
      />

      <div className="card-body d-flex flex-column">
        <h3 className="h4 card-title fw-semibold">{title}</h3>
        <p>{t(project.summary)}</p>

        {/* "What I did": the extra detail, folded away until clicked */}
        {project.highlights && project.highlights.length > 0 && (
          <details className="project-details mb-3">
            <summary>{t(site.ui.projectDetails)}</summary>
            <ul>
              {project.highlights.map((highlight, index) => (
                <li key={index}>{t(highlight)}</li>
              ))}
            </ul>
          </details>
        )}

        <ul className="tag-list tag-list-small mt-auto" aria-label={t(site.ui.builtWith)}>
          {project.tech.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>
      </div>

      {linkTypes.length > 0 && (
        <div className="card-footer d-flex flex-wrap gap-2 py-3">
          {linkTypes.map((type) => (
            <ExternalLink
              key={type}
              href={links[type]}
              className="btn btn-sm btn-outline-primary"
              t={t}
            >
              <Icon name={type} size={16} /> {t(site.ui.projectLinks[type])}
              {/* Screen readers hear e.g. "Code: HanashiAI" rather than just "Code" */}
              <span className="visually-hidden">: {title}</span>
            </ExternalLink>
          ))}
        </div>
      )}
    </article>
  )
}
