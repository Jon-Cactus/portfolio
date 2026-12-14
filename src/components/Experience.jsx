import site from '../data/site.json'
import Section from './Section.jsx'

// A timeline of entries (newest first, in the order they appear in site.json),
// next to a box listing what carries over from your previous work.

export default function Experience({ t }) {
  const { entries, carriesOver } = site.experience

  return (
    <Section id="experience" title={t(site.experience.heading)}>
      <div className="row gx-4 gy-5">
        <div className="col-lg-7">
          <ol className="timeline">
            {entries.map((entry, index) => (
              <li key={index} className="timeline-item reveal">
                <h3 className="h5 mb-1">{t(entry.title)}</h3>
                <p className="timeline-meta mb-2">
                  {t(entry.organisation)}
                  {entry.dates && <> · {t(entry.dates)}</>}
                </p>
                {entry.description && <p className="mb-0">{t(entry.description)}</p>}
              </li>
            ))}
          </ol>
        </div>

        <div className="col-lg-5">
          <div className="carries-over reveal">
            <h3 className="h5 mb-3">{t(carriesOver.heading)}</h3>
            <ul>
              {carriesOver.items.map((item, index) => (
                <li key={index}>{t(item)}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
