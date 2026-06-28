import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'

const reasons = [
  {
    t: 'A boutique scale, by design.',
    d: 'Small enough to know every patient — equipped enough to deliver serious, multi-specialty medicine.',
  },
  {
    t: 'Led by Dr. Gayathiri, end-to-end.',
    d: 'Your consultations, your scans, your protocol — handled by the same trusted hands, every time.',
  },
  {
    t: 'Transparent, ethical pricing.',
    d: 'No upselling, no surprise charges — and an Orthopedic OPD priced at just ₹100 for the community.',
  },
  {
    t: 'Calm, considered architecture.',
    d: 'A hospital that doesn’t feel like one — bright, quiet rooms designed to lower stress, not raise it.',
  },
]

export default function EditorialSplit() {
  return (
    <section className="section bg-ivory">
      <div className="container-narrow grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Image collage */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 relative"
        >
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-soft editorial-img">
            <img
              src="/diksha-fertility-building.jpg"
              alt="Diksha Fertility & Laparoscopy Center at Selviram Hospitals, Melur"
              width="1018"
              height="1280"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Floating quote */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="absolute -left-4 sm:left-6 bottom-10 max-w-[260px] bg-white rounded-2xl shadow-soft p-5 border border-black/[0.04]"
          >
            <span className="font-label uppercase tracking-[0.3em] text-[10px] text-accent">
              Quietly different
            </span>
            <p className="mt-2 font-display italic text-lg text-ink/85 leading-snug">
              "It didn't feel like a hospital. It felt like care."
            </p>
          </motion.div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6"
        >
          <span className="eyebrow gold-divider">Why Families Choose Selviram</span>
          <h2 className="display-h2 text-primary mt-5 text-balance">
            Premium fertility care, <em className="italic text-accent font-medium">without the cold corridors.</em>
          </h2>
          <p className="mt-6 text-lg text-ink/65 leading-[1.7] max-w-xl">
            We rebuilt the fertility hospital experience from the ground up — combining
            the clinical rigor of a metro centre with the warmth of a family-run clinic.
          </p>

          <ul className="mt-10 space-y-6">
            {reasons.map((r, i) => (
              <motion.li
                key={r.t}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="flex gap-5"
              >
                <div className="font-display text-accent text-2xl leading-none w-8 shrink-0 pt-1">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="flex-1 border-l border-black/[0.08] pl-5 -ml-px">
                  <h3 className="font-display text-xl text-primary leading-tight">
                    {r.t}
                  </h3>
                  <p className="mt-1.5 text-ink/65 leading-relaxed">{r.d}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link to="/about" className="btn-primary">
              Read Our Story
            </Link>
            <Link to="/services" className="btn-line">
              Explore Services
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
