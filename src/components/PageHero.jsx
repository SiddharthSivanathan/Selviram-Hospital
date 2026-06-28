import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function PageHero({ eyebrow, title, highlight, description }) {
  const { pathname } = useLocation()
  const segments = pathname.split('/').filter(Boolean)
  return (
    <section className="relative pt-44 md:pt-52 pb-20 md:pb-28 bg-warm-gradient overflow-hidden grain">
      <div aria-hidden className="absolute -top-32 right-0 w-[34rem] h-[34rem] rounded-full bg-accent/[0.15] blur-3xl" />
      <div aria-hidden className="absolute -bottom-20 -left-20 w-[24rem] h-[24rem] rounded-full bg-primary/10 blur-3xl" />
      <div className="container-narrow relative">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.3em] text-ink/55 mb-7"
        >
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-ink/30" />
          {segments.map((s, i) => (
            <span key={i} className="text-primary capitalize">{s}</span>
          ))}
        </motion.nav>

        <div className="text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow gold-divider"
          >
            {eyebrow}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="display-h1 text-primary mt-6 text-balance"
          >
            {title}
            {highlight && (
              <>
                {' '}
                <em className="italic text-accent font-medium">{highlight}</em>
              </>
            )}
          </motion.h1>
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-8 max-w-2xl mx-auto text-lg md:text-xl text-ink/65 leading-[1.7] text-balance"
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  )
}
