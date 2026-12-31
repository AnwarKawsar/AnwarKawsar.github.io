import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { portfolio } from '../data/portfolioData'

export default function LeadershipSection({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section className="page-section leadership-section" id="leadership">
      <SectionHeading index="04" eyebrow="COMMUNITY / STEWARDSHIP" title="Make the room bigger." note="Engineering is a collective verb." reducedMotion={reducedMotion} />
      <div className="leadership-layout">
        <div className="leadership-intro surface-card">
          <span className="eyebrow">PSSC / PEOPLE BEFORE TITLES</span>
          <p>Some of the most important systems are the ones that help people learn together.</p>
          <span className="leadership-monogram" aria-hidden="true">KA<span>+</span></span>
          <div className="leadership-location"><i className="status-dot" /> GSTU · GOPALGANJ</div>
        </div>
        <div className="timeline">
          {portfolio.leadership.map((item, index) => (
            <motion.article
              className="timeline-entry"
              key={item.role}
              initial={reducedMotion ? false : { opacity: 0, x: 16 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.45, delay: index * 0.09 }}
            >
              <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
              <div className="timeline-content">
                <div className="timeline-meta"><span>{item.period}</span><span>GSTU / EEE</span></div>
                <h3>{item.role}</h3>
                <strong>{item.group}</strong>
                <p>{item.note}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
      <div className="leadership-bottom">
        <span>SHARED WORK / 03 ENTRIES</span>
        <span>LISTEN → ORGANIZE → MAKE</span>
      </div>
    </section>
  )
}
