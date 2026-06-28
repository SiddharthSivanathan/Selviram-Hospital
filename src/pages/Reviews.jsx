import { motion } from 'framer-motion'
import { Star, ExternalLink } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import ReviewCard from '../components/ReviewCard.jsx'
import SEO from '../seo/SEO.jsx'
import { reviewsSchema } from '../seo/schemas.js'
import { reviews, reviewSummary } from '../data/reviews.js'

export default function Reviews() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEO schemas={[reviewsSchema()]} />
      <PageHero
        eyebrow="From Our Patients"
        title="Real journeys,"
        highlight="real hope."
        description="Every review here belongs to a family who once stood where you are today."
      />

      {/* Summary */}
      <section className="-mt-8 md:-mt-12 relative z-10">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-soft border border-black/[0.04] p-8 md:p-10 grid md:grid-cols-3 items-center gap-8"
          >
            <div className="text-center md:text-left md:border-r md:border-black/[0.06] md:pr-8">
              <div className="font-display text-6xl md:text-7xl text-primary leading-none">
                {reviewSummary.average}
              </div>
              <div className="flex gap-1 mt-3 justify-center md:justify-start">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <div className="mt-2 text-sm text-ink/55 tracking-wide">
                out of 5 based on {reviewSummary.total} Google reviews
              </div>
            </div>
            <div className="md:col-span-2 text-center md:text-left">
              <h3 className="font-display text-2xl md:text-3xl text-ink/85">
                "Patients consistently describe Dr. Gayathiri as
                <em className="text-accent not-italic"> gentle, sincere </em>
                and deeply patient-focused."
              </h3>
              <a
                href="https://www.google.com/maps?q=Selviram+Hospitals+Melur"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 btn-gold"
              >
                Leave a Review on Google <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow">
          {/* Masonry-style multi column */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
            {reviews.map((r, i) => (
              <div key={r.name} className="mb-6 break-inside-avoid">
                <ReviewCard review={r} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  )
}
