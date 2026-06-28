import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  MessageCircle,
  Microscope,
  ClipboardList,
  Sparkles,
  Baby,
} from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'

const steps = [
  {
    n: '01',
    icon: MessageCircle,
    title: 'A First Conversation',
    text: 'Unhurried, confidential, and free of judgement. We listen before we examine — building the foundation of trust your journey needs.',
  },
  {
    n: '02',
    icon: Microscope,
    title: 'Gentle Evaluation',
    text: 'Hormonal panels, scans and lifestyle review — all under one roof, with results explained in plain language.',
  },
  {
    n: '03',
    icon: ClipboardList,
    title: 'A Personalised Plan',
    text: 'No two journeys are alike. Dr. Gayathiri designs a step-by-step protocol calibrated to your body, your story, your timeline.',
  },
  {
    n: '04',
    icon: Sparkles,
    title: 'Treatment & Care',
    text: 'From cycle tracking to IUI, IVF or surgery — performed in a calm, modern environment with constant emotional support.',
  },
  {
    n: '05',
    icon: Baby,
    title: 'Hope, Realised',
    text: 'Continuous prenatal care, lactation support and a small team that remembers your name — long after the first heartbeat.',
  },
]

export default function JourneyTimeline() {
  return (
    <section className="section bg-ivory relative overflow-hidden">
      <div aria-hidden className="absolute top-20 -left-32 w-96 h-96 rounded-full bg-accent/[0.08] blur-3xl" />
      <div aria-hidden className="absolute bottom-20 -right-32 w-96 h-96 rounded-full bg-primary/[0.06] blur-3xl" />

      <div className="container-narrow relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <SectionHeading
            eyebrow="The Selviram Journey"
            title="A path, gently"
            highlight="walked together."
            description="Five quiet steps — each designed to leave you feeling heard, informed and hopeful."
            align="left"
          />
          <Link to="/contact" className="btn-line self-start md:self-end shrink-0">
            Begin Your Journey →
          </Link>
        </div>

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          <div className="absolute left-0 right-0 top-12 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
          <div className="grid grid-cols-5 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="relative"
              >
                <div className="relative z-10 w-24 h-24 mx-auto rounded-full bg-white border border-black/[0.05] shadow-card grid place-items-center group hover:shadow-soft transition-shadow">
                  <s.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                  <span className="absolute -top-2 -right-2 w-9 h-9 rounded-full bg-accent text-white text-xs font-medium grid place-items-center font-display">
                    {s.n}
                  </span>
                </div>
                <div className="text-center mt-7">
                  <h3 className="font-display text-xl text-primary leading-tight">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm text-ink/65 leading-relaxed">{s.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="lg:hidden space-y-7">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="flex gap-5"
            >
              <div className="flex flex-col items-center">
                <div className="relative w-16 h-16 rounded-full bg-white border border-black/[0.05] shadow-card grid place-items-center shrink-0">
                  <s.icon className="w-5 h-5 text-primary" />
                  <span className="absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full bg-accent text-white text-[10px] font-display grid place-items-center">
                    {s.n}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className="flex-1 w-px bg-accent/30 my-3 min-h-[40px]" />
                )}
              </div>
              <div className="flex-1 pb-2">
                <h3 className="font-display text-xl text-primary leading-tight">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-ink/65 leading-relaxed">{s.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
