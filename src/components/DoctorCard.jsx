import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Phone, Calendar, Clock, ArrowUpRight } from 'lucide-react'
import DoctorMedallion from './DoctorMedallion.jsx'

export default function DoctorCard({ doctor, index = 0, variant = 'standard' }) {
  const isCompact = variant === 'compact'
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.06, duration: 0.55, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="relative h-full bg-white rounded-3xl border border-black/[0.05] overflow-hidden hover:shadow-soft transition-shadow group"
    >
      {/* Editorial number watermark */}
      <span className="absolute top-6 right-7 font-display text-5xl text-accent/15 leading-none select-none">
        N° {doctor.no}
      </span>

      <div className={`relative ${isCompact ? 'p-7' : 'p-8 md:p-9'}`}>
        <div className="flex items-start gap-6">
          <DoctorMedallion
            name={doctor.name}
            image={doctor.image}
            imagePosition={doctor.imagePosition}
            size={isCompact ? 'md' : 'lg'}
          />
          <div className="min-w-0 flex-1 pt-1">
            <span className="font-label uppercase tracking-[0.3em] text-[10px] text-accent">
              {doctor.role}
            </span>
            <h3 className={`font-display text-primary leading-tight mt-1 ${isCompact ? 'text-2xl' : 'text-[1.75rem] md:text-3xl'}`}>
              {doctor.name}
            </h3>
            <p className="text-ink/70 mt-1 italic font-display text-lg">
              {doctor.designation}
            </p>
          </div>
        </div>

        {/* Gold hairline */}
        <div className="mt-6 h-px w-12 bg-accent/60 group-hover:w-20 transition-all duration-500" />

        {doctor.qualifications && (
          <p className="mt-5 text-sm text-ink/65 leading-relaxed">
            {doctor.qualifications}
          </p>
        )}

        {doctor.tags && doctor.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {doctor.tags.map((t) => (
              <span
                key={t}
                className="text-[10px] tracking-[0.15em] uppercase px-2.5 py-1 rounded-full bg-primary/[0.06] text-primary/80 border border-primary/10"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Schedule */}
        {(doctor.days || doctor.timing) && (
          <div className="mt-6 pt-6 border-t border-black/[0.06] grid sm:grid-cols-2 gap-4">
            {doctor.days && (
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/[0.06] grid place-items-center text-primary shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.25em] text-ink/55">Days</div>
                  <div className="text-sm text-ink/85 mt-0.5">{doctor.days}</div>
                </div>
              </div>
            )}
            {doctor.timing && (
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/[0.06] grid place-items-center text-primary shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.25em] text-ink/55">Hours</div>
                  <div className="text-sm text-ink/85 mt-0.5">
                    {doctor.timing}
                    {doctor.verifyTimings && (
                      <sup className="text-accent ml-0.5" title="Timings may vary — please confirm">
                        *
                      </sup>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-5 py-2.5 text-sm font-medium hover:bg-primary-600 hover:-translate-y-0.5 transition-all"
          >
            <Phone className="w-3.5 h-3.5" />
            Contact Reception
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-primary text-sm border-b border-accent/40 pb-0.5 hover:text-accent transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            Request Callback
          </Link>
        </div>

        {doctor.quote && (
          <p className="mt-6 font-display italic text-ink/70 leading-snug border-l-2 border-accent/50 pl-4">
            {doctor.quote}
          </p>
        )}
      </div>
    </motion.article>
  )
}
