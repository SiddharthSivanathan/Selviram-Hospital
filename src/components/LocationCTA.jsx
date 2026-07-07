import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react'

export default function LocationCTA() {
  return (
    <section className="section bg-ivory">
      <div className="container-narrow">
        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl overflow-hidden shadow-soft border border-black/[0.04] min-h-[420px]"
          >
            <iframe
              title="Selviram Hospitals Map"
              src="https://www.google.com/maps?q=Alagar+Kovil+Rd,+Melur,+Tamil+Nadu+625106&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 420 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-3xl bg-teal-gradient text-white p-9 md:p-12 overflow-hidden flex flex-col justify-between"
          >
            <div aria-hidden className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative">
              <span className="eyebrow !text-accent">Visit Us</span>
              <h2 className="display-h2 mt-3 leading-tight">
                Step into a calm,<br />welcoming space.
              </h2>
              <p className="mt-5 text-white/75 leading-relaxed max-w-md">
                Located on Alagar Kovil Road, just minutes from the heart of Melur —
                with ample parking and 24-hour reception.
              </p>

              <ul className="mt-9 space-y-4">
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-white/10 grid place-items-center shrink-0">
                    <MapPin className="w-4 h-4 text-accent" />
                  </span>
                  <div>
                    <div className="text-sm uppercase tracking-[0.2em] text-white/55">Address</div>
                    <div className="font-display text-xl mt-0.5">
                      294/301, Alagar Kovil Rd, Melur,<br />Tamil Nadu 625106
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-white/10 grid place-items-center shrink-0">
                    <Phone className="w-4 h-4 text-accent" />
                  </span>
                  <div>
                    <div className="text-sm uppercase tracking-[0.2em] text-white/55">Phone</div>
                    <Link to="/contact" className="font-display text-xl mt-0.5 hover:text-accent">
                      Contact Reception
                    </Link>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-white/10 grid place-items-center shrink-0">
                    <Clock className="w-4 h-4 text-accent" />
                  </span>
                  <div>
                    <div className="text-sm uppercase tracking-[0.2em] text-white/55">Hours</div>
                    <div className="font-display text-xl mt-0.5">Open 24 Hours · Every day</div>
                  </div>
                </li>
              </ul>
            </div>

            <a
              href="https://www.google.com/maps?q=Alagar+Kovil+Rd,+Melur,+Tamil+Nadu+625106"
              target="_blank"
              rel="noreferrer"
              className="relative mt-10 inline-flex items-center gap-2 self-start px-7 py-3.5 rounded-full bg-accent text-white font-medium hover:bg-accent-600 transition-colors shadow-glow"
            >
              Get Directions
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
