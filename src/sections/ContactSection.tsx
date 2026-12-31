import { portfolio } from '../data/portfolioData'

export default function ContactSection({
  onEmail,
  onCopyEmail,
  contactStatus,
  reducedMotion,
}: {
  onEmail: () => void
  onCopyEmail: () => void
  contactStatus: string
  reducedMotion: boolean
}) {
  return (
    <section className="page-section contact-section" id="contact">
      <div className="contact-grid surface-card">
        <div className="contact-copy">
          <span className="eyebrow"><span className="status-dot" /> OPEN CHANNEL / GSTU</span>
          <h2>Let’s find out<br /><em>what’s possible.</em></h2>
          <p>For research conversations, engineering opportunities, and fellowship paths worth exploring.</p>
          <div className="contact-actions">
            <button className="button button-primary" onClick={onEmail}>Start a conversation <span aria-hidden="true">↗</span></button>
            <button className="button button-quiet" onClick={onCopyEmail}>Copy institutional email</button>
          </div>
          <span className="sr-only" role="status" aria-live="polite">{contactStatus}</span>
        </div>
        <div className="contact-coordinate">
          <div className="contact-orbit" aria-hidden="true"><i /><b /><span /></div>
          <span className="eyebrow">SIGNAL / READY</span>
          <strong>{portfolio.location}</strong>
          <span className="contact-response">Response window / when I’m back at the bench</span>
          <a href="https://github.com/AnwarKawsar" target="_blank" rel="noreferrer" className="github-link">
            GITHUB / ANWARKAWSAR <span aria-hidden="true">↗</span>
          </a>
        </div>
        <span className="contact-index" aria-hidden="true">05</span>
      </div>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} KAWSAR ANWAR / RAVEN</span>
        <span>BUILT FROM QUESTIONS, NOT TEMPLATES.</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })}>BACK TO ORIGIN ↑</button>
      </footer>
    </section>
  )
}
