import { motion } from 'framer-motion'
import { Sparkles, Stethoscope, Building2, HeartPulse, Users, Telescope } from 'lucide-react'

const milestones = [
  {
    year: '1996',
    chapter: 'The Beginning',
    icon: Sparkles,
    title: 'Dr. Latha Ganesan establishes Selviram Hospitals',
    text: 'A single consulting room on Alagar Kovil Road, Melur. The brief: unhurried, ethical fertility care that didn\'t require families to travel to Madurai or Chennai for hope.',
  },
  {
    year: '2016',
    chapter: 'The First Wing',
    icon: Stethoscope,
    title: 'Diksha Fertility & Laparoscopy Center is formalised',
    text: 'IUI, IVF and minimally-invasive gynaecological surgery brought under one in-house programme. First independent IVF lab in the immediate Melur region.',
  },
  {
    year: '2019',
    chapter: 'Going Multi-Specialty',
    icon: Building2,
    title: 'Selviram Hospitals — the building',
    text: 'The current four-storey Selviram Hospitals premises opens at 294/301, Alagar Kovil Road. Orthopaedics and General Surgery become the first new departments alongside the fertility wing.',
  },
  {
    year: '2022',
    chapter: 'Round-the-Clock Care',
    icon: HeartPulse,
    title: '24-hour emergency reception',
    text: 'Patient demand from surrounding villages drove a permanent shift to 24/7 staffing. Nadi Dialysis Centre and a community Orthopaedic OPD priced at ₹100 are added the same year.',
  },
  {
    year: '2025',
    chapter: 'A Team of Twelve',
    icon: Users,
    title: 'Eleven specialties · twelve senior consultants',
    text: 'Cardiology, Neurology, Pulmonology, Gastroenterology, Psychiatry, Nephrology, Dermatology and ENT visiting clinics established — a true multi-specialty hospital, still led from the same Melur address.',
  },
  {
    year: '2030',
    chapter: 'The Path Ahead',
    icon: Telescope,
    title: 'A regional centre for compassionate care',
    text: 'Our next decade: in-house diagnostic imaging, a dedicated maternity & neonatal wing, structured training for rural healthcare workers, and free monthly outreach clinics across Madurai District.',
    future: true,
  },
]

export default function MilestoneTimeline() {
  return (
    <section className="section bg-gradient-to-b from-ivory to-[#F5EDDB] relative overflow-hidden">
      <div aria-hidden className="absolute -top-40 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full bg-accent/[0.08] blur-3xl" />

      <div className="container-narrow relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="num-label">N° 02</span>
          <h2 className="display-h2 text-primary mt-3 leading-tight text-balance">
            From <em className="italic text-accent font-medium">1996</em>, to today, to the years ahead.
          </h2>
          <p className="mt-6 text-ink/65 text-lg leading-relaxed">
            Six chapters of a quietly ambitious hospital — written one careful patient at a time.
          </p>
        </motion.div>

        {/* Desktop: alternating timeline */}
        <div className="hidden lg:block relative">
          {/* Center spine */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent/40 to-transparent" />

          <div className="space-y-20">
            {milestones.map((m, i) => {
              const left = i % 2 === 0
              return (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6 }}
                  className="relative grid grid-cols-12 gap-8 items-center"
                >
                  {/* Year disc on the spine */}
                  <div className="absolute left-1/2 -translate-x-1/2 z-10">
                    <div
                      className={`w-20 h-20 rounded-full grid place-items-center font-display text-xl shadow-card border ${
                        m.future
                          ? 'bg-accent text-white border-accent/30'
                          : 'bg-white text-primary border-black/[0.05]'
                      }`}
                    >
                      {m.year}
                    </div>
                  </div>

                  {left ? (
                    <>
                      <div className="col-span-5 text-right pr-12">
                        <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
                          <m.icon className="w-3.5 h-3.5" />
                          {m.chapter}
                        </div>
                        <h3 className="font-display text-2xl md:text-[1.6rem] text-primary mt-3 leading-tight">
                          {m.title}
                        </h3>
                        <p className="mt-3 text-ink/65 leading-relaxed">{m.text}</p>
                      </div>
                      <div className="col-span-2" />
                      <div className="col-span-5" />
                    </>
                  ) : (
                    <>
                      <div className="col-span-5" />
                      <div className="col-span-2" />
                      <div className="col-span-5 pl-12">
                        <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
                          <m.icon className="w-3.5 h-3.5" />
                          {m.chapter}
                        </div>
                        <h3 className="font-display text-2xl md:text-[1.6rem] text-primary mt-3 leading-tight">
                          {m.title}
                        </h3>
                        <p className="mt-3 text-ink/65 leading-relaxed">{m.text}</p>
                      </div>
                    </>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="lg:hidden space-y-10">
          {milestones.map((m, i) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="flex gap-5"
            >
              <div className="flex flex-col items-center">
                <div
                  className={`w-16 h-16 rounded-full grid place-items-center font-display text-base shadow-card border shrink-0 ${
                    m.future
                      ? 'bg-accent text-white border-accent/30'
                      : 'bg-white text-primary border-black/[0.05]'
                  }`}
                >
                  {m.year}
                </div>
                {i < milestones.length - 1 && (
                  <div className="flex-1 w-px bg-accent/30 my-3 min-h-[40px]" />
                )}
              </div>
              <div className="flex-1 pb-2">
                <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
                  <m.icon className="w-3 h-3" />
                  {m.chapter}
                </div>
                <h3 className="font-display text-xl text-primary mt-2 leading-tight">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm text-ink/65 leading-relaxed">{m.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
