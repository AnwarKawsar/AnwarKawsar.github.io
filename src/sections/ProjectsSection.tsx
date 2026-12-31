import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { portfolio } from '../data/portfolioData'

export default function ProjectsSection({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section className="page-section projects-section" id="projects">
      <SectionHeading index="03" eyebrow="SELECTED WORK / 04 SYSTEMS" title="Builds with a question inside." note="Research, tools, and things that connect." reducedMotion={reducedMotion} />
      <div className="projects-grid">
        {portfolio.projects.map((project, index) => (
          <motion.article
            className={`project-card project-card-${project.accent}`}
            key={project.id}
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-56px' }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.55, delay: index * 0.07 }}
          >
            <div className="project-card-top">
              <span className="eyebrow">{project.index}</span>
              <span className="project-visual-mark" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <div className="project-body">
              <span className="project-signal"><i /> {project.signal}</span>
              <h3>{project.title}</h3>
              <p className="project-summary">{project.summary}</p>
              <p className="project-detail">{project.detail}</p>
            </div>
            <div className="project-card-bottom">
              <div className="tech-list">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <span className="project-index-mark">KA / {project.index.slice(0, 2)}</span>
            </div>
            <span className="project-corner" aria-hidden="true">↗</span>
          </motion.article>
        ))}
      </div>
      <div className="build-log">
        <div className="build-log-title">
          <span className="eyebrow">FIELD LOG / OTHER BUILDS</span>
          <span>Small experiments. Useful questions.</span>
        </div>
        <div className="build-log-items">
          {portfolio.builds.map((build, index) => (
            <div className="build-log-item" key={build.name}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{build.name}</strong>
              <small>{build.type}</small>
              <i aria-hidden="true">↗</i>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
