import SectionHeading from '../components/SectionHeading'
import { portfolio } from '../data/portfolioData'

export default function AboutSection({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section className="page-section about-section" id="about">
      <SectionHeading index="01" eyebrow="PROFILE / 0001" title="Curiosity with a circuit diagram." note="An engineer by training. A researcher by instinct." reducedMotion={reducedMotion} />
      <div className="about-layout">
        <article className="about-statement surface-card">
          <span className="eyebrow">POSITION / UNDER CONSTRUCTION</span>
          <p className="statement-large">
            I like hard questions: what a material can become, what a system can sense, and how to verify that it works.
          </p>
          <p className="body-copy">
            My work moves between electronic engineering and computational research. I’m building depth in chip
            verification, tiny intelligent devices, and the physics of new materials—while keeping room for ideas
            that refuse to stay in one discipline.
          </p>
          <div className="about-signoff"><span>RAVEN / K.A.</span><span>23°50′ N — 90°16′ E</span></div>
        </article>
        <div className="about-meta">
          <article className="surface-card meta-card">
            <span className="eyebrow">01 — CURRENT FRAME</span>
            <strong>Final year.<br />Still asking why.</strong>
            <span className="meta-sub">{portfolio.degree}<br />{portfolio.institution}</span>
            <span className="corner-mark" aria-hidden="true">+</span>
          </article>
          <article className="surface-card meta-card meta-card-location">
            <span className="eyebrow">02 — OPERATING RANGE</span>
            <strong>Two coordinates.<br />One horizon.</strong>
            <span className="meta-sub">Savar / Dhaka<br />Gopalganj, Bangladesh</span>
            <span className="location-grid" aria-hidden="true"><i /><i /><i /><i /></span>
          </article>
        </div>
      </div>
      <div className="discipline-grid">
        <div className="discipline-intro">
          <span className="eyebrow">FOCUS MATRIX / 04</span>
          <p>Four connected questions.<br />One evolving toolkit.</p>
        </div>
        {portfolio.disciplines.map((item) => (
          <article className="discipline-cell" key={item.code}>
            <span className="discipline-code">{item.code}</span>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
            <span className="discipline-rule" />
          </article>
        ))}
      </div>
      <div className="personal-notes">
        <span className="eyebrow">OFF THE BENCH</span>
        {portfolio.notes.map((note) => (
          <div className="personal-note" key={note.label}>
            <span>{note.label}</span><strong>{note.value}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}
