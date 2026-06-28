import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import SEO from '../seo/SEO.jsx'
import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import BriefIntro from '../components/about/BriefIntro.jsx'
import MilestoneTimeline from '../components/about/MilestoneTimeline.jsx'
import MissionVisionValues from '../components/about/MissionVisionValues.jsx'
import AboutStats from '../components/about/AboutStats.jsx'
import FutureGoals from '../components/about/FutureGoals.jsx'

const credentials = [
  'ISO 9001 Quality Management',
  'NABH-aligned protocols',
  'Tamil Nadu Medical Council registered',
  'FOGSI member · Indian Fertility Society',
]

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEO />

      <PageHero
        eyebrow="Our Story · Est. 1996"
        title="Where small-town care"
        highlight="became serious medicine."
        description="The eleven-year story of Selviram Hospitals — from a single fertility consulting room in Melur to South Tamil Nadu's most quietly ambitious multi-specialty hospital."
      />

      {/* 01 — Brief intro band */}
      <BriefIntro />

      {/* 02 — Milestone timeline */}
      <MilestoneTimeline />

      {/* 03 — Mission · Vision · Values */}
      <MissionVisionValues />

      {/* Stats strip */}
      <AboutStats />

      {/* Accreditations */}
      <section className="section bg-ivory">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Standards & Accreditations"
            title="Quality you can"
            highlight="quietly trust."
          />
          <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {credentials.map((c, i) => (
              <motion.div
                key={c}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="p-6 text-center rounded-2xl border border-black/[0.06] bg-white"
              >
                <ShieldCheck className="w-7 h-7 text-accent mx-auto" />
                <p className="mt-3 text-sm font-medium text-ink/80">{c}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Future Goals */}
      <FutureGoals />

      {/* Closing CTA */}
      <section className="section">
        <div className="container-narrow">
          <div className="rounded-3xl bg-teal-gradient text-white p-10 md:p-16 text-center relative overflow-hidden">
            <div aria-hidden className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-accent/15 blur-3xl" />
            <span className="eyebrow !text-accent">A Personal Invitation</span>
            <h2 className="display-h2 mt-4">
              Eleven years on, the answer is still <em className="italic text-accent font-medium">"come in, we'll listen."</em>
            </h2>
            <p className="mt-6 max-w-xl mx-auto text-white/75 leading-relaxed">
              Whether it's a routine consult, a complex second opinion, or a midnight emergency — our door, and our phone, are always open.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a href="tel:+918489449900" className="btn-gold">Call 084894 49900</a>
              <a
                href="tel:+918668190464"
                className="btn-ghost !border-white/30 !text-white hover:!bg-white hover:!text-primary"
              >
                Call 8668190464 / 8489449900
              </a>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
