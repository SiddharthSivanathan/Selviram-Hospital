import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Scan, Baby, GraduationCap, MapPinned, ArrowRight } from 'lucide-react'

const goals = [
  {
    icon: Scan,
    horizon: '2027',
    title: 'In-house diagnostic imaging',
    text: 'CT, MRI and high-end ultrasound brought onto the Melur campus — so every diagnostic loop closes under one roof, with results in hours, not days.',
  },
  {
    icon: Baby,
    horizon: '2028',
    title: 'Dedicated maternity & neonatal wing',
    text: 'A purpose-built mother-and-child block beside the existing Diksha Fertility Center — labour rooms, NICU and a quiet recovery suite designed around the family.',
  },
  {
    icon: GraduationCap,
    horizon: '2029',
    title: 'Selviram School of Allied Healthcare',
    text: 'A structured training programme for rural nurses, lab technicians and emergency responders — bringing skilled hands back to the villages they grew up in.',
  },
  {
    icon: MapPinned,
    horizon: '2030',
    title: 'Free monthly outreach across Madurai District',
    text: 'A rotating mobile clinic visiting Alanganallur, Kottampatti, Othakadai, Sivagangai and beyond — bringing specialist consultations to families that have never met a senior consultant before.',
  },
]

export default function FutureGoals() {
  return (
    <section className="section bg-gradient-to-br from-primary via-primary-700 to-primary-800 text-white relative overflow-hidden">
      <div aria-hidden className="absolute -top-44 -right-32 w-[44rem] h-[44rem] rounded-full bg-accent/15 blur-3xl" />
      <div aria-hidden className="absolute -bottom-44 -left-32 w-[34rem] h-[34rem] rounded-full bg-white/[0.05] blur-3xl" />

      {/* Watermark serif */}
      <span
        aria-hidden
        className="pointer-events-none select-none absolute right-4 -bottom-12 font-display italic text-white/[0.04] leading-none whitespace-nowrap"
        style={{ fontSize: 'clamp(10rem, 18vw, 22rem)' }}
      >
        tomorrow
      </span>

      <div className="container-narrow relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-16"
        >
          <span className="font-label uppercase tracking-[0.4em] text-[10px] text-accent">
            N° 05 — The Path Ahead
          </span>
          <h2 className="display-h2 text-white mt-4 leading-tight text-balance">
            What we are <em className="italic text-accent font-medium">quietly building</em> toward.
          </h2>
          <p className="mt-6 text-white/75 text-lg leading-[1.85] max-w-2xl">
            We don't believe in big announcements. We believe in patient, year-by-year promises to the families who already trust us — and the ones we hope to earn the trust of next.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {goals.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="relative bg-white/[0.06] backdrop-blur-sm rounded-3xl border border-white/15 p-7 md:p-8 hover:bg-white/[0.10] hover:border-accent/30 transition-all group"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-accent/20 grid place-items-center text-accent">
                  <g.icon className="w-5 h-5" strokeWidth={1.6} />
                </div>
                <div className="text-right">
                  <div className="font-label uppercase tracking-[0.3em] text-[10px] text-accent">
                    Horizon
                  </div>
                  <div className="font-display text-3xl text-white mt-1">{g.horizon}</div>
                </div>
              </div>
              <h3 className="font-display text-xl md:text-2xl text-white leading-snug">
                {g.title}
              </h3>
              <div className="mt-4 h-px w-12 bg-accent/60 group-hover:w-20 transition-all duration-500" />
              <p className="mt-4 text-white/70 leading-relaxed text-[15px]">{g.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="font-display italic text-white/70 text-lg max-w-xl mx-auto">
            "The hospitals worth trusting are the ones still asking how to be better."
          </p>
          <p className="mt-2 text-[10px] tracking-[0.35em] uppercase text-white/45">
            — Dr. Gayathiri, Founder
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-gold group">
              Partner With Our Vision
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 text-white/85 border-b border-white/30 pb-1 hover:text-accent hover:border-accent transition-colors"
            >
              Meet the Team Behind It
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
