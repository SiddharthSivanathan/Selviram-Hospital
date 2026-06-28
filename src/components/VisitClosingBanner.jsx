import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Phone, Clock, MapPin, ArrowRight } from 'lucide-react'

export default function VisitClosingBanner() {
  return (
    <section className="section">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[2.5rem] bg-primary text-white p-10 md:p-16 lg:p-20 overflow-hidden"
        >
          {/* glow accents */}
          <div aria-hidden className="absolute -top-40 -right-32 w-[34rem] h-[34rem] rounded-full bg-accent/15 blur-3xl" />
          <div aria-hidden className="absolute -bottom-32 -left-32 w-[26rem] h-[26rem] rounded-full bg-white/5 blur-3xl" />

          {/* watermark serif */}
          <span
            aria-hidden
            className="absolute right-6 -bottom-8 font-display text-[10rem] md:text-[16rem] leading-none text-white/[0.04] select-none"
          >
            Selviram
          </span>

          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="eyebrow !text-accent">A Personal Invitation</span>
              <h2 className="display-h2 mt-5 text-balance">
                Step into a calm, <em className="italic text-accent font-medium">welcoming</em> space.
              </h2>
              <p className="mt-6 max-w-xl text-white/75 leading-[1.75] text-lg">
                We're located on Alagar Kovil Road, just minutes from the heart of
                Melur — with quiet consultation rooms, unhurried care, and a 24-hour
                reception that always answers.
              </p>

              <ul className="mt-10 space-y-5">
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-white/10 grid place-items-center shrink-0">
                    <MapPin className="w-4 h-4 text-accent" />
                  </span>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-white/55 font-medium">Address</div>
                    <div className="font-body text-[15px] font-medium tracking-tight text-white mt-1.5 leading-snug">
                      294/301, Alagar Kovil Road,<br />
                      Melur, Madurai District, Tamil Nadu 625106
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-white/10 grid place-items-center shrink-0">
                    <Phone className="w-4 h-4 text-accent" />
                  </span>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-white/55 font-medium">Direct Line · 24 / 7</div>
                    <a
                      href="tel:+918668190464"
                      className="block font-body text-[15px] font-semibold text-white mt-1.5 hover:text-accent transition-colors tabular-nums tracking-wide"
                      style={{ fontVariantNumeric: 'tabular-nums' }}
                    >
                      +91 86681 90464 &nbsp;·&nbsp; +91 84894 49900
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-white/10 grid place-items-center shrink-0">
                    <Clock className="w-4 h-4 text-accent" />
                  </span>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-white/55 font-medium">Hours</div>
                    <div className="font-body text-[15px] font-medium text-white mt-1.5 tracking-tight">
                      Open 24 Hours <span className="text-white/55">·</span> Every day, including holidays
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white/[0.06] border border-white/10 backdrop-blur p-8 md:p-10">
                <span className="font-label uppercase tracking-[0.35em] text-[10px] text-accent">
                  Begin Today
                </span>
                <h3 className="font-display text-3xl md:text-4xl mt-3 leading-tight">
                  A first conversation, <em className="italic text-accent">at your pace.</em>
                </h3>
                <p className="mt-4 text-white/70 leading-relaxed">
                  Book a confidential consultation with Dr. Gayathiri — no referrals required.
                </p>
                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href="tel:+918489449900"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-accent text-white px-7 py-4 font-medium hover:bg-accent-600 transition-colors group"
                  >
                    Call 084894 49900
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                  <a
                    href="tel:+918668190464"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 text-white px-7 py-4 hover:bg-white hover:text-primary transition-colors"
                  >
                    Or call 086681 90464
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
