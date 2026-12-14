import site from '../data/site.json'

// A link to another website. It:
// - opens in a new tab
// - uses rel="noopener noreferrer", so the other site can't control this tab
// - tells screen-reader users that it will open a new tab
//
// For a link that shows only an icon, pass `label` (e.g. "GitHub"):
// it becomes the link's aria-label, which screen readers read out.

export default function ExternalLink({ href, label, className, children, t }) {
  const newTab = t(site.ui.newTab)

  if (label) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} ${newTab}`}
      >
        {children}
      </a>
    )
  }

  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="visually-hidden"> {newTab}</span>
    </a>
  )
}
