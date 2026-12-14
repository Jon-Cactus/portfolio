import site from '../data/site.json'
import Section from './Section.jsx'

// One group of tags per category in site.json (languages, frameworks, tools).

export default function Skills({ t }) {
  return (
    <Section id="skills" title={t(site.skills.heading)}>
      <div className="row g-4">
        {site.skills.groups.map((group) => (
          <div key={t(group.name)} className="col-md-4 reveal">
            <h3 className="h5 mb-3">{t(group.name)}</h3>
            <ul className="tag-list">
              {group.items.map((skill) => (
                <li key={skill} className="tag">
                  {t(skill)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
