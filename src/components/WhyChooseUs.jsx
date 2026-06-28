import { motion } from 'framer-motion'
import { HeartHandshake, Stethoscope, Coins } from 'lucide-react'

const points = [
  {
    icon: HeartHandshake,
    title: 'Compassionate Care',
    text: 'Every consultation is unhurried, deeply personal and free of judgement — because the journey matters as much as the outcome.',
  },
  {
    icon: Stethoscope,
    title: 'Experienced Specialists',
    text: 'Led by Dr. Gayathiri, our team combines modern reproductive medicine with sincere, patient-first sensibility.',
  },
  {
    icon: Coins,
    title: 'Affordable Treatment',
    text: 'Honest pricing with no hidden costs. Orthopedic consults from just ₹100 — premium care that stays accessible.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="section bg-ivory">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow gold-divider">Why Choose Selviram</span>
          <h2 className="display-h2 text-primary mt-4">
            A different kind of <em className="text-accent">fertility hospital.</em>
          </h2>
          <p className="mt-5 text-ink/65 text-lg leading-relaxed">
            We believe medical excellence and warmth can — and must — co-exist.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-7">
          {points.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="card-soft p-8 text-center md:text-left group"
            >
              <div className="inline-flex w-14 h-14 rounded-2xl bg-accent/[0.12] text-accent items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                <p.icon className="w-6 h-6" strokeWidth={1.6} />
              </div>
              <h3 className="font-display text-2xl text-primary mt-6 leading-tight">
                {p.title}
              </h3>
              <p className="mt-3 text-ink/65 leading-relaxed">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
