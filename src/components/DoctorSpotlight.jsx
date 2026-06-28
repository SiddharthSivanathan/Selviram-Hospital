import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Quote, GraduationCap, Award, Heart, Sparkles } from 'lucide-react'

const tags = ['Infertility Specialist', 'IUI & IVF', 'Laparoscopic Surgery', 'Compassionate Care']

const credentials = [
  { icon: GraduationCap, label: 'Education', value: 'MBBS · DGO · Fellowship in Reproductive Medicine' },
  { icon: Award, label: 'Experience', value: '13+ years in fertility & gynaecology' },
  { icon: Heart, label: 'Philosophy', value: 'Heal the person, not just the prescription' },
  { icon: Sparkles, label: 'Speciality', value: 'High-risk pregnancies & complex infertility' },
]

export default function DoctorSpotlight() {
  return (
    <section className="section bg-primary text-white relative overflow-hidden">
      <div aria-hidden className="absolute -top-40 -right-32 w-[36rem] h-[36rem] rounded-full bg-accent/15 blur-3xl" />
      <div aria-hidden className="absolute -bottom-44 -left-24 w-[28rem] h-[28rem] rounded-full bg-white/[0.05] blur-3xl" />

      <div className="container-narrow relative grid lg:grid-cols-12 gap-14 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative max-w-sm mx-auto">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-accent/15 blur-2xl" />
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden editorial-img">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=700&h=900&fit=crop&auto=format&q=80"
                alt="Dr. Gayathiri — Senior fertility specialist, Selviram Hospitals Melur"
                width="700"
                height="900"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="font-label uppercase tracking-[0.35em] text-[10px] text-accent">
                  Lead Specialist
                </span>
                <p className="font-display text-3xl mt-1">Dr. Gayathiri</p>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-accent text-white grid place-items-center shadow-glow"
            >
              <div className="text-center">
                <div className="font-display text-3xl leading-none">13+</div>
                <div className="text-[9px] uppercase tracking-[0.25em] mt-1">Years</div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <span className="eyebrow !text-accent">Meet Your Specialist</span>
          <h2 className="display-h2 mt-5 text-balance">
            A doctor who <em className="italic text-accent font-medium">listens</em>
            <br className="hidden md:block" /> before she prescribes.
          </h2>

          <div className="mt-9 relative pl-10">
            <Quote className="absolute left-0 top-0 w-7 h-7 text-accent/80" />
            <p className="font-display italic text-[1.4rem] md:text-[1.6rem] leading-[1.4] text-white/95 text-balance">
              "Her gentle and caring nature makes patients feel relaxed and hopeful — even on the hardest days of their journey."
            </p>
            <p className="mt-4 text-sm text-white/55">— From a verified Google review</p>
          </div>

          {/* Credentials */}
          <div className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-6">
            {credentials.map((c) => (
              <div key={c.label} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 border border-white/15 grid place-items-center text-accent shrink-0">
                  <c.icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-white/55">
                    {c.label}
                  </div>
                  <div className="text-sm text-white/85 mt-1 leading-relaxed">{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-2.5">
            {tags.map((t) => (
              <span
                key={t}
                className="text-xs tracking-[0.1em] uppercase px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="tel:+918489449900" className="btn-gold">
              Call 084894 49900
            </a>
            <Link to="/about" className="inline-flex items-center gap-2 text-white/85 border-b border-white/30 pb-1 hover:text-accent hover:border-accent transition-colors">
              About Our Team
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
