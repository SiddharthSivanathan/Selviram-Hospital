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
import BoardOfDirectors from '../components/about/BoardOfDirectors.jsx'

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
        description="The story of Selviram Hospitals — from a single consultancy in Melur to a trusted multi-specialty hospital serving families across the region."
      />

      {/* 01 — Brief intro band */}
      <BriefIntro />

      {/* Board of Directors */}
      <BoardOfDirectors />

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

    </motion.div>
  )
}
