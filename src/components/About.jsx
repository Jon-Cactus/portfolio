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
          {site.about.details.map((detail, index) => (
            <p key={index} className="about-detail">
              {t(detail)}
            </p>
          ))}
        </div>
      </div>
    </Section>
  )
}
