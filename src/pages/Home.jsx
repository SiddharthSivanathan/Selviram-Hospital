import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SEO from '../seo/SEO.jsx'
import { reviewsSchema } from '../seo/schemas.js'
import HeroSection from '../components/HeroSection.jsx'
import PressStrip from '../components/PressStrip.jsx'
import ValuesMarquee from '../components/ValuesMarquee.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import ReviewCard from '../components/ReviewCard.jsx'
import EditorialSplit from '../components/EditorialSplit.jsx'
import JourneyTimeline from '../components/JourneyTimeline.jsx'
import VisitClosingBanner from '../components/VisitClosingBanner.jsx'
import FAQ from '../components/FAQ.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { services } from '../data/services.js'
import { reviews } from '../data/reviews.js'
import { ArrowRight } from 'lucide-react'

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
      <PressStrip />

      <EditorialSplit />

      {/* Services preview */}
      <section className="section">
        <div className="container-narrow">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
            <SectionHeading
              eyebrow="Our Services"
              title="Specialised care,"
              highlight="thoughtfully delivered."
              description="From your first consultation to advanced fertility treatments — a complete circle of support, under one roof."
              align="left"
            />
            <Link to="/services" className="btn-line self-start md:self-end shrink-0">
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <ValuesMarquee />

      <JourneyTimeline />

      {/* Reviews */}
      <section className="section bg-ivory">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="From Our Families"
            title="Stories of"
            highlight="hope & healing."
            description="A few words from the families who have walked this journey with us."
          />
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {reviews.slice(0, 3).map((r, i) => (
              <ReviewCard key={r.name} review={r} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/reviews" className="btn-line">
              Read All Reviews <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <FAQ />

      <VisitClosingBanner />
    </motion.div>
  )
}
