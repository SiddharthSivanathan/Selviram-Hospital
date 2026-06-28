import { motion } from 'framer-motion'
import { Compass, Eye, Heart } from 'lucide-react'

const pillars = [
  {
    icon: Compass,
    label: 'Our Mission',
    title: 'To bring metro-grade healthcare to small-town Tamil Nadu — without the metro-grade journey.',
    body: 'We exist to make excellent, ethical, multi-specialty medical care available within twenty minutes of every family in the Melur and Madurai region — at prices and pace that respect both their wallet and their dignity.',
  },
  {
    icon: Eye,
    label: 'Our Vision',
    title: 'A regional centre that proves serious medicine and small-clinic warmth can co-exist.',
    body: 'By 2030, Selviram Hospitals will be South Tamil Nadu\'s most trusted boutique multi-specialty hospital — known for outcomes that rival the metros and a bedside experience that doesn\'t.',
  },
  {
    icon: Heart,
    label: 'Our Values',
    title: 'Listen first. Diagnose honestly. Treat gently. Charge fairly.',
    body: 'Every protocol, every consultation, every quote begins with the patient — not the procedure. We promise the truth even when the truth is "we don\'t know yet", and we will never recommend a treatment we wouldn\'t recommend to our own family.',
  },
]

export default function MissionVisionValues() {
  return (
    <section className="section bg-ivory">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="num-label">N° 03</span>
          <h2 className="display-h2 text-primary mt-3 leading-tight">
            What we <em className="italic text-accent font-medium">stand for.</em>
          </h2>
          <p className="mt-6 text-ink/65 text-lg leading-relaxed">
            Three quiet promises that shape every consultation, every protocol, every estimate.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="relative bg-white rounded-3xl border border-black/[0.05] p-8 md:p-10 group overflow-hidden hover:shadow-soft transition-shadow"
            >
              {/* Number watermark */}
              <span className="absolute top-6 right-7 font-display text-5xl text-accent/15 leading-none select-none">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div aria-hidden className="absolute -bottom-20 -right-16 w-48 h-48 rounded-full bg-accent/[0.04] group-hover:bg-accent/[0.10] transition-colors" />

              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-primary/[0.07] grid place-items-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <p.icon className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <div className="mt-6 font-label uppercase tracking-[0.35em] text-[10px] text-accent">
                  {p.label}
                </div>
                <h3 className="mt-3 font-display text-[1.4rem] md:text-[1.55rem] text-primary leading-snug">
                  {p.title}
                </h3>
                <div className="mt-5 h-px w-12 bg-accent/60 group-hover:w-20 transition-all duration-500" />
                <p className="mt-5 text-ink/65 leading-relaxed text-[15px]">
                  {p.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
