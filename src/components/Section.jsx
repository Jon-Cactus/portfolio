// The wrapper used by every section below the hero: the same spacing,
// container and <h2> heading each time.
// `id` is what the navbar links to (e.g. "about" for href="#about").

export default function Section({ id, title, children }) {
  const headingId = `${id}-heading`

  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <div className="container">
        <h2 id={headingId} className="section-heading reveal">
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}
