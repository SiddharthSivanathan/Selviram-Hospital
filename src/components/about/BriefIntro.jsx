import { motion } from 'framer-motion'
import { Calendar, MapPin, Stethoscope, ShieldCheck } from 'lucide-react'

const pills = [
  { icon: Calendar, label: 'Established 1996', sub: 'Serving Since 1996' },
  { icon: MapPin, label: 'Melur · Madurai District', sub: 'Tamil Nadu, India' },
  { icon: Stethoscope, label: 'Multi-Specialty Hospital', sub: 'Complete Healthcare Under One Roof' },
  { icon: ShieldCheck, label: '24 Hours · Every Day', sub: 'Emergency & Inpatient Care' },
]

export default function BriefIntro() {
  return (
    <section className="relative pt-2 pb-20 md:pb-24 bg-ivory">
      <div className="container-narrow">
        {/* Editorial opener */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start"
        >
          {/* Left: label + heading */}
          <div className="lg:col-span-5">
            <span className="font-label uppercase tracking-[0.4em] text-[11px] text-accent font-medium">
              Our Story
            </span>
            <h2 className="display-h3 text-primary mt-4 leading-[1.05] text-balance">
              A hospital built around <em className="italic text-accent font-medium">people,</em> not departments.
            </h2>
            <div className="mt-6 h-px w-16 bg-accent" />
            <p className="mt-6 font-display italic text-ink/55 leading-relaxed">
              How a single consultancy in Melur grew, year by year, into a full multi-specialty hospital for families across Madurai District.
            </p>
          </div>

          {/* Right: the story itself */}
          <div className="lg:col-span-7 space-y-5 text-ink/75 leading-[1.85] text-[1.05rem]">
            <p>
              <strong className="text-primary font-medium">Selviram Hospitals</strong> began with a simple question — why should the families of Melur, the surrounding villages and the wider Madurai District travel to a distant city for medical care that should rightfully be available at home.
            </p>
            <p>
              The hospital opened in 1996 as a small consultancy, led by a team that believed clinical seriousness and small-town warmth were not opposing values. The work, from the start, was patient by patient — listening before prescribing, examining before recommending, charging only what was fair.
            </p>
            <p>
              As trust grew, the institution grew with it. Operation theatres followed, then inpatient wards, then a 24-hour emergency reception. In-house diagnostics meant families no longer spent their evenings collecting reports from three different addresses. Senior consultants joined, one at a time, across <em className="italic">Orthopaedics, Cardiology, Neurology, Gastroenterology, Nephrology, General Surgery, ENT, Psychiatry, Obstetrics &amp; Gynaecology, Paediatrics and Anaesthesiology</em> — alongside our specialty wing, the <em className="italic">Diksha Fertility &amp; Laparoscopy Center</em>.
            </p>
            <p>
              Today, Selviram Hospitals is a full multi-specialty hospital — with a broad spectrum of specialties, experienced consultants and a reception that does not close. Yet the way we work has not changed since the first room on the first floor. Decisions still begin with the patient. Estimates are still written down. Consultations are still unhurried.
            </p>
            <p>
              Our commitment for the years ahead is the one we made on the first day: to bring complete, considered medical care closer to the families we serve, without ever letting the hospital outgrow the people inside it. That is what we mean by <em className="italic text-primary">Care You Deserve</em>.
            </p>
          </div>
        </motion.div>

        {/* Quick-glance pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {pills.map((p) => (
            <div
              key={p.label}
              className="bg-white rounded-2xl border border-black/[0.05] p-5 hover:shadow-card transition-shadow"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/[0.07] grid place-items-center text-primary mb-3">
                <p.icon className="w-4 h-4" strokeWidth={1.7} />
              </div>
              <div className="font-display text-[1.05rem] text-primary leading-tight">
                {p.label}
              </div>
              <div className="text-[11px] uppercase tracking-[0.25em] text-ink/55 mt-1">
                {p.sub}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
