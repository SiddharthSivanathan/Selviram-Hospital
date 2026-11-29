import { motion } from 'framer-motion'
import { reviewSummary } from '../data/reviews.js'

const stats = [
  { value: reviewSummary.average.toFixed(1), sup: '★', label: 'Google Rating' },
  { value: String(reviewSummary.total), sup: '', label: 'Google Reviews' },
  { value: '24', sup: '/7', label: 'Always Available' },
  { value: '100', sup: '%', label: 'Patient-First' },
]

export default function StatsBar() {
  return (
    <section className="relative -mt-12 md:-mt-16 z-10">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-3xl shadow-soft border border-black/[0.04] p-6 md:p-10 grid grid-cols-2 md:grid-cols-4 gap-y-6"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="text-center md:px-6 md:border-r border-black/[0.06] last:border-r-0"
            >
              <div className="font-display text-5xl md:text-6xl text-primary leading-none flex items-start justify-center">
                {s.value}
                <span className="text-accent text-2xl md:text-3xl ml-0.5 mt-1">{s.sup}</span>
              </div>
              <div className="mt-3 text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-ink/55 font-medium">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
