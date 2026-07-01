import { motion } from 'framer-motion'

const stats = [
  { value: '30+', sup: '', label: 'Years of Care', sub: 'Serving Since 1996' },
  { value: 'Expert', sup: '', label: 'Medical Team', sub: 'Comprehensive Healthcare Services' },
  { value: '24×7', sup: '', label: 'Emergency Care', sub: 'Emergency, ICU & Inpatient Services' },
  { value: 'Google', sup: '', label: 'Patient Reviews', sub: 'Based on Google Reviews' },
]

export default function AboutStats() {
  return (
    <section className="py-16 md:py-20 bg-primary text-white relative overflow-hidden">
      <div aria-hidden className="absolute -top-32 -right-20 w-[28rem] h-[28rem] rounded-full bg-accent/15 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 -left-20 w-[24rem] h-[24rem] rounded-full bg-white/[0.05] blur-3xl" />

      <div className="container-narrow relative">
        <div className="text-center mb-10">
          <span className="font-label uppercase tracking-[0.4em] text-[10px] text-accent">
            Selviram Hospitals · By the Numbers
          </span>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-y-10"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="text-center md:px-6 md:border-r border-white/15 last:border-r-0"
            >
              <div className="font-display text-5xl md:text-6xl text-white leading-none flex items-start justify-center">
                {s.value}
                {s.sup && (
                  <span className="text-accent text-2xl md:text-3xl ml-0.5 mt-1">{s.sup}</span>
                )}
              </div>
              <div className="mt-3 text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-white/85 font-medium">
                {s.label}
              </div>
              <div className="mt-1.5 text-[11px] text-white/55 italic font-display">
                {s.sub}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
