import { motion } from 'framer-motion'

export default function SectionHeading({
  index,
  eyebrow,
  title,
  note,
  reducedMotion = false,
}: {
  index: string
  eyebrow: string
  title: string
  note?: string
  reducedMotion?: boolean
}) {
  return (
    <motion.div
      className="section-heading"
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-64px' }}
      transition={reducedMotion ? { duration: 0 } : { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="section-heading-main">
        <span className="eyebrow"><span className="eyebrow-index">{index}</span> / {eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {note && <p>{note}</p>}
    </motion.div>
  )
}
