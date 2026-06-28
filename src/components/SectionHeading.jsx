import { motion } from 'framer-motion'

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  light = false,
}) {
  const isCenter = align === 'center'
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className={`max-w-2xl ${isCenter ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && (
        <span className={`eyebrow ${isCenter ? 'gold-divider' : ''} ${light ? '!text-accent' : ''}`}>
          {eyebrow}
        </span>
      )}
      <h2
        className={`display-h2 mt-4 ${
          light ? 'text-white' : 'text-primary'
        }`}
      >
        {title}{' '}
        {highlight && <em className="text-accent not-italic">{highlight}</em>}
      </h2>
      {description && (
        <p
          className={`mt-5 text-lg leading-relaxed ${
            light ? 'text-white/75' : 'text-ink/65'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  )
}
