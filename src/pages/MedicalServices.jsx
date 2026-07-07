import { motion } from 'framer-motion'
import SEO from '../seo/SEO.jsx'
import PageHero from '../components/PageHero.jsx'
import MedicalServicesSection from '../components/MedicalServicesSection.jsx'

export default function MedicalServices() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEO />
      <PageHero
        eyebrow="Medical Services"
        title="Expert care"
        highlight="across every speciality."
        description="Explore our dedicated departments, equipped with advanced technology and delivered with personalised compassion."
      />
      <MedicalServicesSection />
    </motion.div>
  )
}
