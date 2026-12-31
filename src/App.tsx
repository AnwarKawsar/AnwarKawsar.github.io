import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import CommandPalette from './components/CommandPalette'
import type { PaletteCommand } from './components/CommandPalette'
import CoordinateRail from './components/CoordinateRail'
import { emailAddress } from './data/portfolioData'
import AboutSection from './sections/AboutSection'
import ContactSection from './sections/ContactSection'
import HeroSection from './sections/HeroSection'
import LeadershipSection from './sections/LeadershipSection'
import ProjectsSection from './sections/ProjectsSection'
import ResearchSection from './sections/ResearchSection'

const navigation = [
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'projects', label: 'Projects' },
  { id: 'lab', label: 'Lab' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
]

export default function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [liteMode, setLiteMode] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [ratio, setRatio] = useState(0.7)
  const [activeSection, setActiveSection] = useState('about')
  const [contactStatus, setContactStatus] = useState('')
  const cursorRef = useRef<HTMLDivElement>(null)

  const navigateTo = useCallback((section: string) => {
    const target = document.getElementById(section)
    if (location.pathname !== `/${section}`) navigate(`/${section}`)
    if (target) target.scrollIntoView({ behavior: reducedMotion || liteMode ? 'instant' : 'smooth', block: 'start' })
  }, [liteMode, location.pathname, navigate, reducedMotion])

  useEffect(() => {
    const section = location.pathname.slice(1)
    if (!section) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: reducedMotion || liteMode ? 'instant' : 'smooth', block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [liteMode, location.pathname, reducedMotion])

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
    const observer = new IntersectionObserver((entries) => {
      const focusLine = window.innerHeight * 0.2
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) =>
          Math.abs(a.target.getBoundingClientRect().top - focusLine) -
          Math.abs(b.target.getBoundingClientRect().top - focusLine),
        )
      if (visible[0]) setActiveSection(visible[0].target.id)
    }, { rootMargin: '-12% 0px -68% 0px', threshold: [0, 0.1, 0.35, 0.6] })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (liteMode || reducedMotion) return
    let cancelled = false
    let cleanup: () => void = () => {}
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(([gsapModule, scrollModule, lenisModule]) => {
      if (cancelled) return
      const { gsap } = gsapModule
      const { ScrollTrigger } = scrollModule
      gsap.registerPlugin(ScrollTrigger)
      const lenis = new lenisModule.default({ duration: 1.05, smoothWheel: true })
      const tick = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      const triggers = gsap.utils.toArray<HTMLElement>('.discipline-cell')
        .map((cell, index) => gsap.fromTo(cell,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            delay: index * 0.07,
            ease: 'power2.out',
            scrollTrigger: { trigger: cell.parentElement, start: 'top 83%', once: true },
          },
        ))
      ScrollTrigger.refresh()
      cleanup = () => {
        gsap.ticker.remove(tick)
        triggers.forEach((trigger) => trigger.scrollTrigger?.kill())
        lenis.destroy()
      }
    }).catch((error: unknown) => {
      if (!cancelled) {
        console.error('Unable to initialize enhanced scrolling.', error)
        setContactStatus('Enhanced scrolling is unavailable; native scrolling remains active.')
      }
    })
    return () => {
      cancelled = true
      cleanup()
    }
  }, [liteMode, reducedMotion])

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    if (!media.matches || reducedMotion) return
    document.documentElement.classList.add('has-custom-cursor')
    const move = (event: PointerEvent) => {
      cursorRef.current?.style.setProperty('--cursor-x', `${event.clientX}px`)
      cursorRef.current?.style.setProperty('--cursor-y', `${event.clientY}px`)
    }
    const press = () => cursorRef.current?.classList.add('is-pressed')
    const release = () => cursorRef.current?.classList.remove('is-pressed')
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', release)
    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
    }
  }, [reducedMotion])

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(emailAddress())
      setContactStatus('Institutional email copied to clipboard.')
    } catch {
      setContactStatus('Clipboard access is unavailable in this browser. Use Start a conversation instead.')
    }
  }, [])

  const commands = useMemo<PaletteCommand[]>(() => [
    ...navigation.map((item) => ({
      id: `go-${item.id}`,
      title: `Go to ${item.label}`,
      detail: `Navigate to / ${item.id}`,
      run: () => navigateTo(item.id),
    })),
    {
      id: 'copy-email',
      title: 'Copy institutional email',
      detail: 'Compose the address and copy it',
      run: () => { void copyEmail() },
    },
    {
      id: 'toggle-lite',
      title: liteMode ? 'Disable low-power mode' : 'Enable low-power mode',
      detail: 'Pause WebGL and reduce continuous effects',
      run: () => setLiteMode((current) => !current),
    },
    {
      id: 'toggle-motion',
      title: reducedMotion ? 'Enable motion' : 'Reduce motion',
      detail: 'Pause smooth scrolling and animated transitions',
      run: () => setReducedMotion((current) => !current),
    },
    {
      id: 'cv',
      title: 'CV · not uploaded',
      detail: 'No verified CV file is available yet',
      disabled: true,
      run: () => undefined,
    },
  ], [copyEmail, liteMode, navigateTo, reducedMotion])

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'never'}>
    <div className={`site-shell${liteMode ? ' mode-lite' : ''}${reducedMotion ? ' mode-reduced' : ''}`}>
      <a className="skip-link" href="#/about" onClick={(event) => {
        event.preventDefault()
        navigateTo('about')
      }}>Skip to content</a>
      <CoordinateRail liteMode={liteMode} />
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />
      <header className="site-header">
        <button className="wordmark" onClick={() => navigateTo('home')} aria-label="Kawsar Anwar — back to top">
          <span className="wordmark-glyph">K<span>.</span></span>
          <span className="wordmark-label">K / A <small>RAVEN</small></span>
        </button>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <button
              key={item.id}
              className={activeSection === item.id ? 'is-current' : ''}
              aria-current={activeSection === item.id ? 'location' : undefined}
              onClick={() => navigateTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="header-tools">
          <span className="availability"><i /> OPEN TO RESEARCH</span>
          <button className="palette-trigger" onClick={() => setPaletteOpen(true)} aria-label="Open command palette">
            <span>⌘</span><kbd>K</kbd>
          </button>
        </div>
      </header>

      <main id="main-content">
        <HeroSection
          liteMode={liteMode}
          reducedMotion={reducedMotion}
          onNavigate={navigateTo}
          onOpenPalette={() => setPaletteOpen(true)}
        />
        <AboutSection reducedMotion={reducedMotion} />
        <ResearchSection ratio={ratio} onRatioChange={setRatio} />
        <ProjectsSection reducedMotion={reducedMotion} />
        <LeadershipSection reducedMotion={reducedMotion} />
        <ContactSection
          contactStatus={contactStatus}
          reducedMotion={reducedMotion || liteMode}
          onCopyEmail={() => { void copyEmail() }}
          onEmail={() => { window.location.href = `mailto:${emailAddress()}` }}
        />
      </main>

      <motion.div
        className="mode-indicator"
        initial={false}
        animate={{ opacity: liteMode || reducedMotion ? 1 : 0 }}
        aria-live="polite"
      >
        {liteMode && <span><i /> LOW-POWER VIEW</span>}
        {reducedMotion && <span><i /> REDUCED MOTION</span>}
      </motion.div>
      <CommandPalette open={paletteOpen} commands={commands} onClose={() => setPaletteOpen(false)} />
    </div>
    </MotionConfig>
  )
}
