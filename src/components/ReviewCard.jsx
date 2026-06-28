import { motion } from 'framer-motion'
import { Star, BadgeCheck } from 'lucide-react'

export default function ReviewCard({ review, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.06, duration: 0.6 }}
      className="relative bg-white rounded-2xl shadow-card border border-black/[0.04] p-7 pl-8 border-l-4 border-l-accent/70 hover:shadow-soft transition-shadow"
    >
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < review.rating ? 'fill-accent text-accent' : 'text-ink/15'
            }`}
          />
        ))}
        <span className="ml-2 text-[11px] uppercase tracking-[0.2em] text-ink/45">
          {review.date}
        </span>
      </div>
      <p className="font-display text-[1.15rem] text-ink/85 leading-snug italic">
        "{review.text}"
      </p>
      <div className="mt-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 grid place-items-center text-primary font-display text-lg">
          {review.name.charAt(0)}
        </div>
        <div>
          <div className="flex items-center gap-1.5 text-ink font-medium text-sm">
            {review.name}
            {review.isLocalGuide && (
              <BadgeCheck className="w-3.5 h-3.5 text-primary" title="Local Guide" />
            )}
          </div>
          <div className="text-[11px] text-ink/50">
            {review.isLocalGuide ? 'Google Local Guide' : 'Verified Patient'}
          </div>
        </div>
      </div>
    </motion.article>
  )
}
