import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'

const specialties = [
  { name: 'Orthopaedics', icon: Icons.Bone },
  { name: 'Nephrology', icon: Icons.Droplet },
  { name: 'Urology', icon: Icons.Activity },
  { name: 'Neurosurgery', icon: Icons.Brain },
  { name: 'Cardiology', icon: Icons.HeartPulse },
  { name: 'Fertility', icon: Icons.Baby },
  { name: 'Interventional Pulmonology', icon: Icons.Wind },
  { name: 'Medical Gastroenterology', icon: Icons.Stethoscope },
]

export default function SpecialtyTree() {
  return (
    <section className="section bg-[#F5EDDB] overflow-hidden">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="eyebrow gold-divider">Specialty network</span>
          <h2 className="display-h2 text-primary mt-4 text-balance">
            Specialist care, <em className="italic text-accent font-medium">connected.</em>
          </h2>
          <p className="mt-5 text-ink/65 leading-relaxed">
            Explore the specialist services available at Selviram Hospitals.
          </p>
        </motion.div>

        <div className="mt-12 lg:mt-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative z-10 mx-auto max-w-sm rounded-2xl bg-primary px-6 py-5 text-center text-white shadow-soft"
          >
            <Icons.Hospital className="mx-auto h-6 w-6 text-accent" aria-hidden="true" />
            <h3 className="mt-2 font-display text-2xl">Our Specialists</h3>
            <p className="mt-1 text-sm text-white/70">One team, many disciplines</p>
          </motion.div>

          <div aria-hidden="true" className="mx-auto hidden h-8 w-px bg-accent/50 lg:block" />
          <div className="relative mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4 lg:gap-5 lg:pt-8">
            <div
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-0 hidden h-px bg-accent/50 lg:block"
            />
            {specialties.map(({ name, icon: Icon }, index) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="relative rounded-2xl border border-black/[0.06] bg-white p-5 text-center shadow-card before:absolute before:left-1/2 before:top-0 before:hidden before:h-8 before:w-px before:-translate-y-full before:bg-accent/50 lg:before:block"
              >
                <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-primary/[0.07] text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-display text-xl text-primary">{name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ink/50">
                  Specialist care
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
