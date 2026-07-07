import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Plus, Minus } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { faqSchema } from '../seo/schemas.js'

export const faqs = [
  {
    q: 'Which is the best multi-specialty hospital in Melur?',
    a: 'Selviram Hospitals, located on Alagar Kovil Road in Melur, is one of the most trusted multi-specialty hospitals in the Madurai District. We host 12 senior specialists across fertility, surgery, cardiology, neurology, gastroenterology and more — open 24 hours, every day.',
  },
  {
    q: 'Do you provide 24-hour emergency services?',
    a: 'Yes. Selviram Hospitals is open 24 hours, 7 days a week — including weekends and holidays. For emergencies, contact our 24-hour reception via the contact page and our on-call team will respond immediately.',
  },
  {
    q: 'How do I reach Selviram Hospitals for a consultation?',
    a: 'We do not take bookings through the website. The fastest way is to contact our 24-hour reception via the contact page — our team will guide you. Walk-ins are welcome any time of day or night, and no referral is required.',
  },
  {
    q: 'Where exactly is Selviram Hospitals located?',
    a: 'We are at 294/301, Alagar Kovil Road, Melur, Madurai District, Tamil Nadu 625106 — easily reachable from Madurai city, Alanganallur, Kottampatti, Othakadai and Sivagangai.',
  },
  {
    q: 'Which medical specialties are available at the hospital?',
    a: 'We offer Fertility & Gynaecology, Orthopaedics, General Surgery & Urology, Surgical Gastroenterology, Cardiology, Neurology, Pulmonology, Dermatology, Psychiatry, Nephrology and ENT.',
  },
  {
    q: 'Do I need a referral to see Dr. Gayathiri?',
    a: 'No — anyone can walk in or contact our reception via the contact page. Initial consultations are unhurried and confidential.',
  },
  {
    q: 'What is the cost of treatment at Selviram?',
    a: 'We follow honest, transparent pricing — your treatment estimate is shared in writing before anything begins. Our Orthopaedic OPD is intentionally priced at ₹100 to remain accessible to the community.',
  },
  {
    q: 'How long does a typical fertility journey take here?',
    a: 'Every story is different. Some couples conceive within a single IUI cycle; others need a longer, layered protocol. We never promise timelines we cannot honour — we design a step-by-step plan together.',
  },
  {
    q: 'Is my information kept confidential?',
    a: 'Absolutely. All consultations, records and communications are strictly private. Our small, dedicated team is trained in patient confidentiality and emotional sensitivity.',
  },
  {
    q: 'Can I consult from outside Melur?',
    a: 'Yes. Many of our families travel from Madurai city, Karaikudi, Sivagangai and beyond. Contact our reception via the contact page for a pre-consultation so your first in-person visit feels prepared and personal.',
  },
  {
    q: 'Do you accept health insurance?',
    a: 'We accept most major Indian health insurance providers and assist patients with claims and pre-authorisation. Please contact reception via the contact page with your policy details for confirmation.',
  },
  {
    q: 'Is ambulance service available?',
    a: 'Yes — emergency ambulance support is available 24 hours. Contact reception via the contact page to request ambulance dispatch and we will coordinate with you on the way.',
  },
  {
    q: 'Do you offer IUI and IVF treatment?',
    a: 'Yes. Dr. Gayathiri leads our fertility wing and personally manages IUI, IVF, laparoscopic surgery and high-risk pregnancy care — with end-to-end protocols designed around each couple.',
  },
  {
    q: 'Can I consult a cardiologist, neurologist or other specialist?',
    a: 'Yes. We host visiting senior specialists for Cardiology, Neurology, Pulmonology, Dermatology, Psychiatry, Nephrology and ENT — see the Doctors page for each specialist\'s day and timing.',
  },
  {
    q: 'Do you offer health checkups and diagnostics?',
    a: 'Yes. We offer routine and pre-treatment diagnostics including ultrasound, hormonal panels and basic pathology, performed in-house. Speak to our front desk for a customised package.',
  },
]

function Item({ q, a, open, onClick }) {
  return (
    <div className="border-b border-black/[0.08]">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between gap-6 py-7 text-left group"
      >
        <h3 className="font-display text-xl md:text-2xl text-primary leading-snug group-hover:text-accent transition-colors">
          {q}
        </h3>
        <span
          className={`w-10 h-10 rounded-full grid place-items-center shrink-0 border transition-all ${
            open ? 'bg-primary text-white border-primary' : 'border-primary/30 text-primary'
          }`}
        >
          {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden"
          >
            <p className="pb-7 pr-14 text-ink/65 leading-[1.75] text-[1.02rem]">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(0)

  // Inject FAQ JSON-LD directly into <head>
  useEffect(() => {
    const s = document.createElement('script')
    s.type = 'application/ld+json'
    s.setAttribute('data-seo-managed', 'true')
    s.setAttribute('data-faq', 'true')
    s.textContent = JSON.stringify(faqSchema(faqs))
    document.head.appendChild(s)
    return () => s.remove()
  }, [])

  return (
    <section className="section bg-ivory">
      <div className="container-narrow grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="Frequently Asked"
            title="Quiet answers"
            highlight="to honest questions."
            align="left"
          />
          <p className="mt-6 text-ink/65 leading-relaxed">
            Still wondering? Reach our 24-hour reception via the contact page.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary !py-3 !px-6 text-sm">
              Ask Us Anything
            </Link>
            <Link to="/contact" className="btn-line text-sm">
              Contact Reception
            </Link>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-black/[0.08]">
            {faqs.map((f, i) => (
              <Item
                key={f.q}
                q={f.q}
                a={f.a}
                open={open === i}
                onClick={() => setOpen(open === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
