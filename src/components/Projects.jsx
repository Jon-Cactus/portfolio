import site from '../data/site.json'
import projects from '../data/projects.json'
import ProjectCard from './ProjectCard.jsx'
import Section from './Section.jsx'

// One card per project in projects.json, in the same order as the file.
// 1 column on phones, 2 on tablets, 3 on wide screens.

export default function Projects({ t }) {
  return (
    <Section id="projects" title={t(site.projects.heading)}>
      <ul className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4 list-unstyled">
        {projects.map((project) => (
          <li key={project.title} className="col reveal">
            <ProjectCard project={project} t={t} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
