import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { ArrowUpRight } from 'lucide-react'

export default function ServiceCard({ service, index = 0 }) {
  const Icon = Icons[service.icon] || Icons.HeartPulse
  const num = String(index + 1).padStart(2, '0')
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.07, duration: 0.6, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="relative bg-white rounded-3xl border border-black/[0.05] p-8 md:p-9 group overflow-hidden transition-shadow hover:shadow-soft"
    >
      {/* Number watermark */}
      <span className="absolute top-6 right-7 font-display text-5xl text-accent/15 leading-none select-none">
        {num}
      </span>
      <div aria-hidden className="absolute -bottom-20 -right-16 w-48 h-48 rounded-full bg-accent/[0.04] group-hover:bg-accent/[0.10] transition-colors" />

      <div className="relative">
        <div className="w-14 h-14 rounded-2xl bg-primary/[0.07] grid place-items-center text-primary mb-7 group-hover:bg-primary group-hover:text-white transition-colors">
          <Icon className="w-6 h-6" strokeWidth={1.5} />
        </div>
        <div className="flex items-baseline gap-3 flex-wrap">
          <h3 className="text-2xl md:text-[1.7rem] text-primary font-display leading-tight">
            {service.title}
          </h3>
          {service.price && (
            <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
              From {service.price}
            </span>
          )}
        </div>
        <div className="mt-3 h-px w-12 bg-accent/40 group-hover:w-20 transition-all duration-500" />
        <p className="mt-5 text-ink/65 leading-relaxed">{service.short}</p>
        <Link
          to="/services"
          className="mt-7 inline-flex items-center gap-1.5 text-primary text-sm font-medium tracking-wide group/link"
        >
          <span className="border-b border-accent/40 pb-0.5">Know More</span>
          <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </motion.div>
  )
}
