import site from '../data/site.json'
import ExternalLink from './ExternalLink.jsx'
import Icon from './Icon.jsx'
import Section from './Section.jsx'

// Links to email and profiles. There's no contact form on purpose:
// a form needs a server to send the message, and this site has none.

export default function Contact({ t }) {
  const { email, github, linkedin } = site.links

  return (
    <Section id="contact" title={t(site.contact.heading)}>
      <div className="reveal">
        <p className="lead mb-4">{t(site.contact.text)}</p>

        <ul className="contact-links list-unstyled d-flex flex-wrap gap-3 mb-0">
          <li>
            {/* Shows the address, so visitors without an email app can copy it */}
            <a className="btn btn-primary btn-lg" href={`mailto:${email}`}>
              <Icon name="mail" /> {email}
            </a>
          </li>
          <li>
            <ExternalLink href={github} className="btn btn-outline-primary btn-lg" t={t}>
              <Icon name="github" /> GitHub
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={linkedin} className="btn btn-outline-primary btn-lg" t={t}>
              <Icon name="linkedin" /> LinkedIn
            </ExternalLink>
          </li>
        </ul>
      </div>
    </Section>
  )
}
