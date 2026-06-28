import { motion } from 'framer-motion'
import PageHero from '../components/PageHero.jsx'
import DoctorsGrid from '../components/DoctorsGrid.jsx'
import SEO from '../seo/SEO.jsx'
import { physicianSchema } from '../seo/schemas.js'
import { doctors, hospitalNote } from '../data/doctors.js'

export default function Doctors() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEO schemas={doctors.map((d) => physicianSchema(d))} />
      <PageHero
        eyebrow="Our Medical Team · Selviram Hospitals"
        title="Senior specialists,"
        highlight="quietly at your service."
        description={hospitalNote}
      />

      <DoctorsGrid />
    </motion.div>
  )
}
