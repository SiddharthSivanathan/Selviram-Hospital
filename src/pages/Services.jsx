import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { ChevronDown, ArrowRight, Phone } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import SEO from '../seo/SEO.jsx'
import { services, categories } from '../data/services.js'
import EditorialSplit from '../components/EditorialSplit.jsx'
import JourneyTimeline from '../components/JourneyTimeline.jsx'

function ServiceItem({ service, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  const Icon = Icons[service.icon] || Icons.HeartPulse
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="card-soft overflow-hidden"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-5 p-6 md:p-7 text-left"
      >
        <div className="w-14 h-14 rounded-2xl bg-primary/[0.08] grid place-items-center text-primary shrink-0">
          <Icon className="w-6 h-6" strokeWidth={1.6} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-3">
            <h3 className="font-display text-2xl md:text-3xl text-primary leading-tight">
              {service.title}
            </h3>
            {service.price && (
              <span className="text-[11px] uppercase tracking-[0.25em] text-accent font-medium">
                From {service.price}
              </span>
            )}
          </div>
          <p className="mt-1 text-ink/65 line-clamp-1">{service.short}</p>
        </div>
        <motion.div animate={{ rotate: open ? 180 : 0 }} className="text-primary shrink-0">
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden border-t border-black/[0.05]"
          >
            <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8 bg-ivory/60">
              <div>
                <span className="eyebrow">About this service</span>
                <p className="mt-3 text-ink/75 leading-relaxed">{service.description}</p>
              </div>
              <div>
                <span className="eyebrow">What to expect</span>
                <ul className="mt-3 space-y-2.5">
                  {service.whatToExpect.map((b) => (
                    <li key={b} className="flex gap-2 text-ink/75">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Services() {
  const [activeCat, setActiveCat] = useState('All')
  const filtered =
    activeCat === 'All' ? services : services.filter((s) => s.category === activeCat)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEO />
      <PageHero
        eyebrow="What We Offer"
        title="Comprehensive care,"
        highlight="under one roof."
        description="From fertility consultations to advanced surgery and prenatal care — every service designed around your comfort and outcome."
      />

      <section className="section">
        <div className="container-narrow grid lg:grid-cols-12 gap-10">
          {/* Sidebar */}
          <aside className="lg:col-span-3 space-y-6">
            <div className="card-soft p-6">
              <span className="eyebrow">Filter By</span>
              <div className="mt-4 flex flex-wrap lg:flex-col gap-2">
                {['All', ...categories].map((c) => (
                  <button
                    key={c}
                    onClick={() => setActiveCat(c)}
                    className={`text-left px-4 py-2.5 rounded-full lg:rounded-xl text-sm transition-all ${
                      activeCat === c
                        ? 'bg-primary text-white'
                        : 'bg-ivory text-ink/70 hover:bg-primary/5 hover:text-primary'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-teal-gradient text-white p-7 relative overflow-hidden">
              <div aria-hidden className="absolute -top-20 -right-16 w-56 h-56 rounded-full bg-accent/20 blur-3xl" />
              <span className="eyebrow !text-accent">Need Guidance?</span>
              <h3 className="font-display text-2xl mt-3 leading-tight">
                Not sure which service is right for you?
              </h3>
              <p className="mt-3 text-sm text-white/75">
                Speak with our care team — we'll listen, then guide.
              </p>
              <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">
                Book this Service <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="mt-4 pt-4 border-t border-white/15">
                <Link to="/contact" className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-accent" /> Contact our care team
                </Link>
              </div>
            </div>
          </aside>

          {/* Services list */}
          <div className="lg:col-span-9 space-y-5">
            {filtered.map((s, i) => (
              <ServiceItem key={s.id} service={s} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>
      {activeCat === 'Fertility Treatments' && (
        <>
          <EditorialSplit />
          <JourneyTimeline />
        </>
      )}
    </motion.div>
  )
}
