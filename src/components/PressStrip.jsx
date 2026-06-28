import { motion } from 'framer-motion'

// Press / accreditation logos rendered as elegant wordmarks
const items = [
  { name: 'The Times of India', style: 'font-display italic text-2xl' },
  { name: 'FOGSI Member', style: 'font-label tracking-[0.3em] text-sm' },
  { name: 'Indian Fertility Society', style: 'font-display text-xl' },
  { name: 'NABH · Aligned', style: 'font-label tracking-[0.3em] text-sm' },
  { name: 'The Hindu — Health', style: 'font-display italic text-2xl' },
  { name: 'ISO 9001 : 2015', style: 'font-label tracking-[0.3em] text-sm' },
]

export default function PressStrip() {
  return (
    <section className="py-14 md:py-16 bg-ivory border-y border-black/[0.06]">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-9"
        >
          <span className="eyebrow-dark gold-divider">
            Featured & Accredited
          </span>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-8 items-center">
          {items.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="text-center text-ink/45 hover:text-primary transition-colors"
            >
              <span className={`${item.style} uppercase-none whitespace-nowrap`}>
                {item.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
