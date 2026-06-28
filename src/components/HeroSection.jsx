import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Star, ArrowRight, ArrowDown, Phone } from 'lucide-react'

function GoldRule({ className = '' }) {
  return (
    <span aria-hidden className={`block h-px bg-gradient-to-r from-accent via-accent/40 to-transparent ${className}`} />
  )
}

function Sigil({ className = '' }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <circle cx="40" cy="40" r="32" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="40" cy="40" r="22" stroke="currentColor" strokeWidth="0.5" />
      <path d="M40 14c2 9 8 14 15 18-7 4-13 9-15 18-2-9-8-14-15-18 7-4 13-9 15-18z" fill="currentColor" opacity="0.85"/>
      <circle cx="40" cy="58" r="2.5" fill="currentColor" />
    </svg>
  )
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-32 pb-16 md:pb-20 grain">
      {/* Subtle warm gradient */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#F8F1E3] via-ivory to-ivory" />
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ duration: 1.6 }}
        className="absolute -top-44 -right-32 w-[44rem] h-[44rem] rounded-full bg-accent/[0.13] blur-3xl"
      />
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 1.6, delay: 0.3 }}
        className="absolute -bottom-44 -left-32 w-[36rem] h-[36rem] rounded-full bg-primary/[0.07] blur-3xl"
      />

      {/* Ghost word behind */}
      <span
        aria-hidden
        className="pointer-events-none select-none absolute inset-x-0 top-[18%] text-center font-display italic text-ink/[0.045] leading-none whitespace-nowrap"
        style={{ fontSize: 'clamp(12rem, 22vw, 24rem)' }}
      >
        selviram
      </span>

      <div className="relative container-wide pt-12 md:pt-16">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left — editorial type */}
          <div className="lg:col-span-7 lg:pr-4 relative">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="flex items-center gap-3 mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-label uppercase tracking-[0.35em] text-[11px] text-ink/65">
                Melur, Madurai · Currently consulting · 24 / 7
              </span>
            </motion.div>

            <h1 className="display-h1 text-primary text-balance">
              <motion.span
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.2, 0.7, 0.2, 1] }}
                className="block"
              >
                Where
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
                className="block italic font-medium text-accent -mt-2 md:-mt-3"
              >
                hope
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.44, ease: [0.2, 0.7, 0.2, 1] }}
                className="block -mt-2 md:-mt-3"
              >
                begins.
              </motion.span>
            </h1>

            {/* Gold hairline */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.9, duration: 1, ease: 'easeOut' }}
              style={{ transformOrigin: 'left' }}
              className="mt-8 h-px w-44 bg-accent"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="mt-8 text-lg md:text-xl text-ink/70 leading-[1.75] max-w-xl text-balance"
            >
              A boutique multi-specialty hospital in the heart of Melur — where
              senior consultants meet unhurried, deeply personal care.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.15, duration: 0.6 }}
              className="mt-5 font-display italic text-ink/55"
            >
              — Under the care of Dr. Gayathiri
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.6 }}
              className="mt-11 flex flex-wrap items-center gap-5"
            >
              <a href="tel:+918489449900" className="btn-primary group">
                <Phone className="w-4 h-4" />
                Call 084894 49900
              </a>
              <a
                href="tel:+918668190464"
                className="inline-flex items-center gap-2 text-primary border-b border-accent/40 pb-1 hover:text-accent transition-colors text-sm font-medium tracking-wide"
              >
                <Phone className="w-3.5 h-3.5" />
                or 086681 90464
              </a>
            </motion.div>

            {/* Bottom rating ribbon */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.6 }}
              className="mt-14 flex items-center gap-6 flex-wrap"
            >
              <div className="flex items-center gap-2">
                <span className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-accent text-accent" />
                  ))}
                </span>
                <span className="font-display text-lg text-primary">4.8</span>
                <span className="text-[11px] uppercase tracking-[0.25em] text-ink/55">
                  on Google
                </span>
              </div>
              <span className="hidden sm:block w-px h-4 bg-ink/15" />
              <span className="text-[11px] uppercase tracking-[0.25em] text-ink/55">
                13 verified families
              </span>
              <span className="hidden sm:block w-px h-4 bg-ink/15" />
              <span className="text-[11px] uppercase tracking-[0.25em] text-ink/55">
                FOGSI member
              </span>
            </motion.div>
          </div>

          {/* Right — magazine-cover figure */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative max-w-md lg:max-w-none mx-auto">
              {/* Frame */}
              <div className="relative">
                {/* outer hairline gold frame */}
                <div className="absolute -inset-3 border border-accent/30 rounded-[2.75rem] pointer-events-none" />

                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-soft editorial-img bg-ivory">
                  <img
                    src="/hero-image.jpg"
                    alt="Selviram Hospitals building — multi-specialty hospital in Melur, Madurai, Tamil Nadu"
                    width="1078"
                    height="1172"
                    loading="eager"
                    fetchpriority="high"
                    decoding="async"
                    className="img-reveal w-full h-full object-cover"
                  />
                  {/* Subtle bottom shade for caption legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/55 via-primary/0 to-primary/0" />

                  {/* Corner sigil */}
                  <div className="absolute top-6 left-6 text-white/85">
                    <Sigil className="w-12 h-12" />
                  </div>

                  {/* N° badge */}
                  <div className="absolute top-7 right-7 text-right text-white">
                    <div className="font-label uppercase tracking-[0.3em] text-[9px] text-accent">
                      Issue
                    </div>
                    <div className="font-display text-3xl italic mt-1">N° 01</div>
                  </div>

                  {/* Bottom editorial caption */}
                  <div className="absolute left-7 right-7 bottom-7 text-white">
                    <div className="flex items-center gap-3">
                      <span className="h-px w-8 bg-accent" />
                      <span className="font-label uppercase tracking-[0.35em] text-[10px] text-accent">
                        Selviram Hospitals
                      </span>
                    </div>
                    <p className="font-display italic text-xl md:text-2xl leading-snug mt-3">
                      Elevating healthcare to a new level — near you.
                    </p>
                    <p className="mt-2 text-[11px] tracking-[0.25em] uppercase text-white/55">
                      Selviram Hospitals · Melur
                    </p>
                  </div>
                </div>
              </div>

              {/* Single floating refined testimonial */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.7 }}
                className="absolute -bottom-10 -left-4 sm:-left-12 w-60 bg-ivory rounded-2xl shadow-soft p-5 border border-black/[0.04]"
              >
                <div className="flex gap-0.5 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-ink/80 font-display italic leading-snug">
                  "Gentle, sincere, deeply patient-focused."
                </p>
                <div className="mt-3 pt-3 border-t border-black/[0.06] flex items-center justify-between">
                  <span className="text-[10px] text-ink/55 tracking-[0.2em] uppercase">
                    Verified · Google
                  </span>
                  <span className="font-display text-xs text-accent italic">— A.R.</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom masthead rule */}
      <div className="relative container-wide mt-16 md:mt-20">
        <GoldRule />
        <div className="mt-4 flex items-center justify-between text-[10px] tracking-[0.4em] uppercase text-ink/55">
          <span>Care You Deserve</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="hidden md:inline-flex items-center gap-2 text-primary/70"
          >
            Scroll <ArrowDown className="w-3 h-3" />
          </motion.span>
          <span>A Boutique Fertility Studio</span>
        </div>
      </div>
    </section>
  )
}
