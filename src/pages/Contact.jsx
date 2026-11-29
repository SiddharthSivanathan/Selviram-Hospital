import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import ContactForm from '../components/ContactForm.jsx'
import SEO from '../seo/SEO.jsx'

const contactPoints = [
  {
    icon: MapPin,
    title: 'Visit',
    line: '294/301, Alagar Kovil Rd, Melur, Tamil Nadu 625106',
    href: 'https://www.google.com/maps?q=Alagar+Kovil+Rd,+Melur,+Tamil+Nadu+625106',
    action: 'Get Directions',
  },
  {
    icon: Phone,
    title: 'Call',
    line: 'Available via the navigation bar',
    href: '/contact',
    action: 'Contact Reception',
  },
  {
    icon: Mail,
    title: 'Email',
    line: 'selviramhospitals1992@gmail.com',
    href: 'mailto:selviramhospitals1992@gmail.com',
    action: 'Send Email',
  },
  {
    icon: Clock,
    title: 'Hours',
    line: 'Open 24 Hours · 7 days a week',
    href: null,
    action: null,
  },
]

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEO />
      <PageHero
        eyebrow="Get in Touch"
        title="We're here,"
        highlight="whenever you're ready."
        description="Reach out for a confidential consultation, a second opinion, or simply to ask a question. We respond to every enquiry — usually within hours."
      />

      <section className="section">
        <div className="container-narrow grid lg:grid-cols-12 gap-10">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 card-soft p-7 md:p-10"
          >
            <span className="eyebrow">Send a Message</span>
            <h2 className="font-display text-3xl md:text-4xl text-primary mt-2">
              Tell us a little about your journey.
            </h2>
            <p className="mt-3 text-ink/60">
              Our care team will get back to you confidentially within a few hours.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </motion.div>

          {/* Sidebar */}
          <div className="lg:col-span-5 space-y-5">
            {contactPoints.map((p, i) => (
              <motion.a
                key={p.title}
                href={p.href || '/contact'}
                target={p.href && p.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                className="block card-soft p-6 hover:shadow-soft transition-shadow group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/[0.08] grid place-items-center text-primary shrink-0">
                    <p.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-label uppercase tracking-[0.3em] text-[10px] text-accent">
                      {p.title}
                    </div>
                    <div className="font-display text-xl text-ink mt-1">{p.line}</div>
                    {p.action && (
                      <span className="inline-flex items-center gap-1 text-sm text-primary mt-2 group-hover:gap-2 transition-all">
                        {p.action} <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              </motion.a>
            ))}

          </div>
        </div>
      </section>

      {/* Closing banner — no map */}
      <section className="pb-24">
        <div className="container-narrow">
          <div className="rounded-3xl bg-teal-gradient text-white p-10 md:p-14 text-center relative overflow-hidden">
            <div aria-hidden className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-accent/15 blur-3xl" />
            <span className="eyebrow !text-accent">A Quiet Welcome</span>
            <h2 className="display-h3 mt-4">Walk in, anytime.</h2>
            <p className="mt-4 max-w-xl mx-auto text-white/75 leading-relaxed">
              294/301, Alagar Kovil Rd, Melur, Tamil Nadu 625106 · Open 24 Hours · Every day
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-gold">Contact Reception</Link>
              <a
                href="mailto:selviramhospitals1992@gmail.com"
                className="inline-flex items-center gap-2 text-white/85 border-b border-white/30 pb-1 hover:text-accent hover:border-accent transition-colors"
              >
                Or email selviramhospitals1992@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
