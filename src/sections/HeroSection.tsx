import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { portfolio } from '../data/portfolioData'

const UnitCell = lazy(() => import('../components/UnitCell'))

function CellFallback() {
  return (
    <svg className="cell-fallback" viewBox="0 0 360 360" role="img" aria-label="ABX3 unit cell schematic">
      <path d="M92 113 207 67l81 64-116 49zM92 113v137l80 54V180m116-49v138l-116 35m116-173-116 49" />
      <path d="m92 250 116-49 80 68M207 67v64M92 113l80 67 116-49" />
      <circle className="atom-core" cx="172" cy="180" r="19" />
      <circle className="atom-halide" cx="207" cy="67" r="8" />
      <circle className="atom-halide" cx="288" cy="131" r="8" />
      <circle className="atom-halide" cx="172" cy="249" r="8" />
      <circle className="atom-halide" cx="92" cy="181" r="8" />
      <circle className="atom-corner" cx="92" cy="113" r="6" />
      <circle className="atom-corner" cx="207" cy="131" r="6" />
      <circle className="atom-corner" cx="288" cy="269" r="6" />
      <circle className="atom-corner" cx="172" cy="304" r="6" />
      <circle className="atom-corner" cx="92" cy="250" r="6" />
    </svg>
  )
}

export default function HeroSection({
  liteMode,
  reducedMotion,
  onNavigate,
  onOpenPalette,
}: {
  liteMode: boolean
  reducedMotion: boolean
  onNavigate: (section: string) => void
  onOpenPalette: () => void
}) {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
        >
          <div className="hero-kicker"><span className="status-dot" /> EEE / MATERIALS / INTELLIGENCE</div>
          <h1 id="hero-title">A mind for<br /><em>the unseen.</em></h1>
          <p className="hero-intro">
            I’m <strong>{portfolio.name}</strong> — Raven in the lab. An electrical engineer learning to read
            materials, systems, and the space between them.
          </p>
          <div className="hero-facts">
            <span>{portfolio.degree}</span>
            <span>{portfolio.institution} <i>·</i> {portfolio.session}</span>
            <span>{portfolio.location}</span>
          </div>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => onNavigate('projects')}>
              Enter the lab <span aria-hidden="true">↗</span>
            </button>
            <button className="button button-quiet" onClick={onOpenPalette}>
              <span className="command-mark">⌘</span> Open command line <kbd>K</kbd>
            </button>
          </div>
          <span className="hero-caption">FIG 001. / CRYSTAL AS A STARTING POINT</span>
        </motion.div>

        <motion.div
          className={`hero-specimen${liteMode ? ' is-lite' : ''}`}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.18 }}
        >
          <div className="specimen-topline"><span>LIVE SPECIMEN / 001</span><span>ABX₃</span></div>
          <div className="specimen-stage">
            <div className="specimen-crosshair specimen-crosshair-a" />
            <div className="specimen-crosshair specimen-crosshair-b" />
            {liteMode ? <CellFallback /> : <Suspense fallback={<CellFallback />}><UnitCell animate={!reducedMotion} /></Suspense>}
            <span className="atom-label atom-label-a">A · CATION</span>
            <span className="atom-label atom-label-b">B · METAL</span>
            <span className="atom-label atom-label-x">X · HALIDE</span>
            <span className="specimen-coordinate coordinate-a">x 01.240 Å</span>
            <span className="specimen-coordinate coordinate-b">z 90.00°</span>
            <div className="axis-indicator" aria-hidden="true">
              <span className="axis-x">x</span><span className="axis-y">y</span><span className="axis-z">z</span>
              <i /><b /><em />
            </div>
          </div>
          <div className="specimen-footer">
            <span><i className="legend-dot metal-dot" /> A-site</span>
            <span><i className="legend-dot core-dot" /> B-site</span>
            <span><i className="legend-dot halide-dot" /> X-site</span>
            <span className="specimen-interact">{liteMode ? 'STATIC VIEW' : 'DRAG TO ROTATE'}</span>
          </div>
          <div className="specimen-index">GSTU / MATERIALS LAB / DHAKA, BD</div>
        </motion.div>
      </div>
      <button className="scroll-cue" onClick={() => onNavigate('about')}>
        <span>SCROLL TO EXPLORE</span><i />
      </button>
    </section>
  )
}
