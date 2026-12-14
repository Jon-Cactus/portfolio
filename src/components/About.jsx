import site from '../data/site.json'
import Section from './Section.jsx'

export default function About({ t }) {
  return (
    <Section id="about" title={t(site.about.heading)}>
      <div className="row">
        <div className="col-lg-8 reveal">
          {site.about.paragraphs.map((paragraph, index) => (
            <p key={index} className="lead">
              {t(paragraph)}
            </p>
          ))}
        </div>
      </div>
    </Section>
  )
}
