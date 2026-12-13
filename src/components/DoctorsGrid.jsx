import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { doctors, doctorCategories } from '../data/doctors.js'
import DoctorCard from './DoctorCard.jsx'

export default function DoctorsGrid() {
  const [active, setActive] = useState('All')
  const filtered = useMemo(
    () => (active === 'All' ? doctors : doctors.filter((d) => d.category === active)),
    [active]
  )

  return (
    <section className="section">
      <div className="container-narrow">
        {/* Filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-2 mb-12"
        >
          <span className="font-label uppercase tracking-[0.35em] text-[10px] text-ink/55 mr-3">
            Filter
          </span>
          {doctorCategories.map((c) => {
            const isActive = active === c
            return (
              <button
                key={c}
                onClick={() => setActive(active === c ? 'All' : c)}
                className={`px-4 py-2 rounded-full text-sm tracking-wide transition-all ${
                  isActive
                    ? 'bg-primary text-white shadow-soft'
                    : 'bg-white border border-black/[0.08] text-ink/70 hover:border-primary/40 hover:text-primary'
                }`}
              >
                {c}
              </button>
            )
          })}
        </motion.div>

        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 gap-7"
        >
          {filtered.map((d, i) => (
            <DoctorCard key={d.id} doctor={d} index={i} />
          ))}
        </motion.div>

        {/* Footnote */}
        <p className="mt-12 text-xs text-ink/50 leading-relaxed">
          <sup className="text-accent">*</sup> Consultation timings may
          occasionally vary based on doctor availability. Please confirm by calling{' '}
          . Please confirm by contacting our 24-hour reception via the
          <Link to="/contact" className="text-primary border-b border-accent/40 hover:text-accent">
            contact page
          </Link>
          .
        </p>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-16"
          aria-labelledby="duty-medical-officer-heading"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/10 bg-primary px-7 py-8 text-white shadow-soft md:px-10">
            <div aria-hidden="true" className="absolute -right-20 -top-24 h-64 w-64 rounded-full border border-white/10" />
            <div aria-hidden="true" className="absolute right-16 -top-10 h-28 w-28 rounded-full border border-accent/30" />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="font-label uppercase tracking-[0.35em] text-[10px] text-accent-200">
                  Duty Medical Officer
                </span>
                <h2
                  id="duty-medical-officer-heading"
                  className="mt-2 font-display text-3xl text-white md:text-4xl"
                >
                  Dr. Yashika
                </h2>
                <p className="mt-2 text-sm text-white/70">Emergency and 24-hour medical support</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <span className="rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-xs font-medium text-white">
                  Every Day
                </span>
                <span className="rounded-full border border-accent/40 bg-accent/15 px-4 py-2 text-xs font-medium text-accent-100">
                  24 Hours
                </span>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </section>
  )
}
