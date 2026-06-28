import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar } from 'lucide-react'
import { doctors } from '../data/doctors.js'
import DoctorMedallion from './DoctorMedallion.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function VisitingSpecialists() {
  // Exclude the lead specialist (Dr. Gayathiri) — she has her own spotlight
  const visiting = doctors.filter((d) => !d.featured)

  return (
    <section className="section bg-ivory">
      <div className="container-narrow">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <SectionHeading
            eyebrow="Selviram Hospital · Visiting Specialists"
            title="Multi-specialty care,"
            highlight="under one roof."
            description="Our fertility expertise sits within a wider team of senior specialists — across orthopaedics, cardiology, neurology, surgery and more — so your family is cared for, end-to-end."
            align="left"
          />
          <Link to="/doctors" className="btn-line self-start md:self-end shrink-0">
            Meet the Full Team <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiting.map((d, i) => (
            <motion.article
              key={d.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: i * 0.04, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="relative bg-white rounded-2xl border border-black/[0.05] p-6 hover:shadow-soft transition-shadow group flex gap-5 items-start"
            >
              <DoctorMedallion name={d.name} size="md" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-display text-accent text-sm">N° {d.no}</span>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-ink/40">
                    {d.speciality}
                  </span>
                </div>
                <h3 className="font-display text-xl text-primary mt-1 leading-tight">
                  {d.name}
                </h3>
                <p className="text-sm text-ink/65 mt-0.5 italic font-display">
                  {d.designation}
                </p>
                <div className="mt-3 flex items-start gap-1.5 text-[12px] text-ink/55">
                  <Calendar className="w-3 h-3 mt-0.5 text-accent shrink-0" />
                  <span>
                    {d.days} · {d.timing}
                    {d.verifyTimings && <sup className="text-accent">*</sup>}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
