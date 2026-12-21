import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Mail, ArrowRight, CheckCircle2 } from 'lucide-react'

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M13.5 21.95v-8.06h2.7l.4-3.14h-3.1V8.74c0-.91.25-1.53 1.55-1.53h1.66V4.4c-.28-.04-1.27-.13-2.42-.13-2.4 0-4.04 1.46-4.04 4.14v2.31H7.55v3.14h2.7v8.06h3.25z"/>
  </svg>
)
const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor"/>
  </svg>
)
const YoutubeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3-5.2 3z"/>
  </svg>
)

function LotusMark({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <path d="M24 8c1.5 4.5 4.5 7.5 7.5 9-3 1.5-6 4.5-7.5 9-1.5-4.5-4.5-7.5-7.5-9 3-1.5 6-4.5 7.5-9z" fill="currentColor"/>
      <path d="M10 22c4.5 0 7.5 1.5 10.5 6-4.5 0-7.5-1.5-10.5-6z" fill="#C9933A"/>
      <path d="M38 22c-4.5 0-7.5 1.5-10.5 6 4.5 0 7.5-1.5 10.5-6z" fill="#C9933A"/>
      <circle cx="24" cy="34" r="2.5" fill="currentColor"/>
    </svg>
  )
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const onSubscribe = (e) => {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 4000)
  }

  return (
    <footer className="relative mt-24 bg-primary text-white/85 overflow-hidden">
      <div aria-hidden className="absolute -top-32 -right-20 w-[28rem] h-[28rem] rounded-full bg-accent/15 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 -left-20 w-[24rem] h-[24rem] rounded-full bg-white/5 blur-3xl" />

      {/* Big CTA newsletter band */}
      <div className="relative border-b border-white/10">
        <div className="container-narrow py-16 md:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <span className="eyebrow !text-accent">Stay in Touch</span>
            <h3 className="font-display text-4xl md:text-5xl text-white mt-4 leading-tight text-balance">
              Letters of <em className="text-accent italic">hope</em>, in your inbox.
            </h3>
            <p className="mt-5 text-white/70 max-w-md leading-relaxed">
              Occasional notes from Dr. Gayathiri on fertility, wellness and the
              gentler side of medicine. No spam. Ever.
            </p>
          </motion.div>
          <motion.form
            onSubmit={onSubscribe}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-6 relative"
          >
            <div className="flex flex-col sm:flex-row gap-3 bg-white/10 backdrop-blur rounded-full p-2 border border-white/15">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-transparent px-5 py-3 text-white placeholder:text-white/45 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent text-white px-6 py-3 font-medium hover:bg-accent-600 transition-colors"
              >
                Subscribe <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -bottom-7 left-2 text-sm text-accent flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Thank you — welcome to the family.
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>

      {/* Main grid */}
      <div className="relative container-narrow pt-16 pb-12 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <Link to="/" className="mb-7 flex items-center gap-4 group">
            <span className="h-32 w-32 shrink-0 overflow-hidden rounded-2xl bg-white p-1 shadow-soft flex items-center justify-center md:h-36 md:w-36 lg:h-40 lg:w-40">
              <img
                src="/selviram-logo.png"
                alt="Selviram Hospitals logo"
                width="400"
                height="400"
                loading="lazy"
                decoding="async"
                className="h-[115%] w-[115%] max-w-none object-contain select-none group-hover:scale-[1.03] transition-transform"
                draggable={false}
              />
            </span>
            <div className="max-w-44 leading-tight border-l border-white/25 pl-4">
              <div className="font-label text-[11px] tracking-[0.38em] text-accent uppercase md:text-xs">
                Est. 1992
              </div>
              <div className="font-display italic text-white text-lg mt-1 md:text-xl">
                Care You Deserve
              </div>
            </div>
          </Link>
          <p className="text-white/65 leading-[1.8] max-w-md text-[15px]">
            A multi-specialty hospital in Melur, Tamil Nadu — pairing senior
            specialists across fertility, surgery, cardiology, neurology and more
            with the unhurried warmth of a family clinic. Where hope, quietly, begins.
          </p>
          <div className="flex items-center gap-3 mt-7">
            {[FacebookIcon, InstagramIcon, YoutubeIcon].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 grid place-items-center rounded-full border border-white/20 text-white/70 hover:bg-accent hover:text-white hover:border-accent transition-all"
                aria-label="Social link"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-label uppercase text-xs tracking-[0.35em] text-accent mb-6">
            Explore
          </h4>
          <ul className="space-y-3.5">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About Us' },
              { to: '/services', label: 'Services' },
              { to: '/reviews', label: 'Patient Stories' },
              { to: '/contact', label: 'Contact Us' },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-white/75 hover:text-accent transition-colors text-[15px]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="font-label uppercase text-xs tracking-[0.35em] text-accent mb-6">
            Visit Us
          </h4>
          <ul className="space-y-5">
            <li className="flex gap-3">
              <MapPin className="w-4 h-4 text-accent mt-1 shrink-0" />
              <span className="text-white/80 text-[15px] leading-relaxed">
                294/301, Alagar Kovil Rd, Melur,<br />Tamil Nadu 625106
              </span>
            </li>
            <li className="flex gap-3 items-center">
              <Phone className="w-4 h-4 text-accent shrink-0" />
              <Link to="/contact" className="text-white/80 hover:text-accent transition-colors text-[15px]">
                Contact Reception
              </Link>
            </li>
            <li className="flex gap-3 items-center">
              <Mail className="w-4 h-4 text-accent shrink-0" />
              <a href="mailto:selviramhospitals1992@gmail.com" className="text-white/80 hover:text-accent transition-colors text-[15px]">
                selviramhospitals1992@gmail.com
              </a>
            </li>
            <li className="flex gap-3 items-center">
              <Clock className="w-4 h-4 text-accent shrink-0" />
              <span className="text-white/80 text-[15px]">Open 24 Hours · Every day</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-narrow py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs tracking-wide text-white/60">
          <p>© 2025 Selviram Hospitals. All rights reserved.</p>
          <p className="font-label uppercase text-[10px] tracking-[0.4em] text-accent">
            — Where Hope Begins —
          </p>
          <p className="flex gap-5">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
