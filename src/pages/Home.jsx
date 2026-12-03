import { motion } from 'framer-motion'
import SEO from '../seo/SEO.jsx'
import { reviewsSchema } from '../seo/schemas.js'
import HeroSection from '../components/HeroSection.jsx'
import ValuesMarquee from '../components/ValuesMarquee.jsx'
import VisitClosingBanner from '../components/VisitClosingBanner.jsx'
import FAQ from '../components/FAQ.jsx'
import SpecialtyTree from '../components/SpecialtyTree.jsx'

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEO schemas={[reviewsSchema()]} />
      <HeroSection />

      <ValuesMarquee />

      <SpecialtyTree />

      <FAQ />

      <VisitClosingBanner />
    </motion.div>
  )
}
