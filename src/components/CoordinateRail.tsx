import { useEffect, useState } from 'react'

export default function CoordinateRail({ liteMode }: { liteMode: boolean }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight
        setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <aside className="coordinate-rail" aria-hidden="true">
      <span className="rail-brand">K / A</span>
      <span className="rail-line"><i style={{ height: `${progress * 100}%` }} /></span>
      <span className="rail-reading">{String(Math.round(progress * 100)).padStart(3, '0')}%</span>
      <span className="rail-mode">{liteMode ? 'LITE' : 'SYS'}</span>
    </aside>
  )
}
