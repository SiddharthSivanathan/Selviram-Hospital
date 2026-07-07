import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'

const heroFeature = {
  title: 'CT Scan & Imaging Centre',
  description:
    'Our advanced CT Scan and imaging facilities deliver fast, high-resolution diagnostics for precise care across neurology, cardiology and trauma. Every image is supported by experienced radiologists and modern 3D visualization tools.',
  image:
    'https://images.unsplash.com/photo-1512007268726-16ae683f40c7?auto=format&fit=crop&w=1200&q=80',
  stat: '24/7 imaging support with rapid reporting',
}

const highlights = [
  {
    title: 'Neonatal Intensive Care Unit (NICU & PICU)',
    description:
      'State-of-the-art neonatal and paediatric critical care, with specialist teams offering continuous monitoring, gentle treatment and family-centred support.',
    image:
      'https://images.unsplash.com/photo-1517346251845-1f9b94f1a1ea?auto=format&fit=crop&w=1200&q=80',
    badge: 'Dedicated newborn care',
  },
  {
    title: 'Advanced IVF Lab',
    description:
      'Our IVF laboratory combines meticulous embryology protocols and sterile lab design to support families through every step of fertility treatment.',
    image:
      'https://images.unsplash.com/photo-1580281657521-4c2fabe5ed24?auto=format&fit=crop&w=1200&q=80',
    badge: 'Precision reproductive services',
  },
  {
    title: 'Laparoscopic Surgery Centre',
    description:
      'Minimally invasive surgical procedures using advanced laparoscopic equipment, enabling faster recovery times and reduced hospital stays for complex procedures.',
    image:
      'https://images.unsplash.com/photo-1516627145497-ae6968895b2e?auto=format&fit=crop&w=1200&q=80',
    badge: 'Minimally invasive care',
  },
  {
    title: 'Cardiology & Cardiac Care Unit',
    description:
      'Comprehensive cardiac diagnostics and treatment with advanced monitoring systems, interventional procedures, and expert cardiologists providing specialized patient care.',
    image:
      'https://images.unsplash.com/photo-1579154204601-01d82fb6655a?auto=format&fit=crop&w=1200&q=80',
    badge: 'Heart health excellence',
  },
]

const technologyGallery = [
  { title: 'MRI Machine', image: 'https://images.unsplash.com/photo-1581828131847-3c3168a0d911?auto=format&fit=crop&w=900&q=80' },
  { title: 'Dialysis Unit', image: 'https://images.unsplash.com/photo-1576765607925-e71b0e5f36eb?auto=format&fit=crop&w=900&q=80' },
  { title: 'Endoscopy Suite', image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=900&q=80' },
  { title: 'Neuro Microscope', image: 'https://images.unsplash.com/photo-1510751007277-369e5d431d15?auto=format&fit=crop&w=900&q=80' },
  { title: 'Lab Diagnostics', image: 'https://images.unsplash.com/photo-1581093588401-3b3d87d3ae3d?auto=format&fit=crop&w=900&q=80' },
  { title: 'IVF Embryology', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80' },
]

export default function MedicalServicesSection() {
  return (
    <section className="section overflow-hidden">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Facilities"
          title="Facilities & care"
          highlight="at Selviram Hospitals"
          description="Premium clinical environments and specialised technology designed to deliver safe, empathetic care from diagnosis through recovery."
          align="left"
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <motion.div
              className="max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="eyebrow gold-divider">Featured facility</span>
              <h2 className="display-h2 mt-4 text-primary">{heroFeature.title}</h2>
              <p className="mt-6 text-ink/70 leading-relaxed text-lg">
                {heroFeature.description}
              </p>
            </motion.div>
            <motion.div
              className="grid gap-4 sm:grid-cols-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.div
                className="rounded-3xl border border-black/[0.08] bg-white p-6 shadow-card"
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-[0.8rem] uppercase tracking-[0.28em] text-accent font-semibold">Precision focus</p>
                <p className="mt-3 text-ink/75 leading-relaxed">Real-time scan interpretation for fast treatment planning.</p>
              </motion.div>
              <motion.div
                className="rounded-3xl border border-black/[0.08] bg-white p-6 shadow-card"
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-[0.8rem] uppercase tracking-[0.28em] text-accent font-semibold">Rapid reporting</p>
                <p className="mt-3 text-ink/75 leading-relaxed">Expert radiologists delivering actionable insights quickly.</p>
              </motion.div>
            </motion.div>
            <motion.div
              className="rounded-[2rem] bg-primary/5 border border-primary/10 px-6 py-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ backgroundColor: 'rgba(20, 102, 120, 0.08)' }}
            >
              <p className="text-sm uppercase tracking-[0.32em] text-accent font-semibold">Always available</p>
              <p className="mt-3 text-ink/75 text-base leading-relaxed">{heroFeature.stat}</p>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative overflow-hidden rounded-[3rem] bg-slate-100 shadow-soft"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={heroFeature.image}
              alt="CT scan unit"
              className="h-full w-full object-cover min-h-[420px]"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute bottom-6 left-6 rounded-3xl bg-white/90 border border-black/[0.06] p-5 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.3em] text-accent font-semibold">Imaging technology</p>
              <p className="mt-2 text-lg text-primary font-semibold">High-resolution CT scanning</p>
            </div>
          </motion.div>
        </div>

        <div className="mt-20 space-y-14">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`grid gap-8 items-center ${index % 2 === 0 ? 'lg:grid-cols-[0.95fr_1.05fr]' : 'lg:grid-cols-[1.05fr_0.95fr]'} lg:items-center`}
            >
              <motion.div
                className={`${index % 2 === 0 ? '' : 'order-2 lg:order-none'}`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="rounded-[2rem] overflow-hidden shadow-soft"
                  whileHover={{ boxShadow: '0 30px 60px rgba(0,0,0,0.15)' }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full object-cover min-h-[340px] transition-transform duration-500 hover:scale-110"
                    loading="lazy"
                    decoding="async"
                  />
                </motion.div>
              </motion.div>
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.1 }}
              >
                <motion.span
                  className="eyebrow gold-divider inline-block"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                >
                  {item.badge}
                </motion.span>
                <motion.h3
                  className="display-h3 text-primary"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                >
                  {item.title}
                </motion.h3>
                <motion.p
                  className="text-ink/70 leading-relaxed text-lg"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.4 }}
                >
                  {item.description}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                >
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  >
                    Explore related care
                    <Icons.ArrowUpRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="flex flex-wrap items-center justify-between gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <span className="eyebrow gold-divider">Clinical technology</span>
              <h3 className="display-h3 text-primary mt-4">Facility technology gallery</h3>
            </div>
            <Link
              to="/services"
              className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
            >
              View all services
            </Link>
          </motion.div>

          <motion.div
            className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
          >
            {technologyGallery.map((item) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 24, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group overflow-hidden rounded-[2rem] border border-black/[0.06] bg-white shadow-card cursor-pointer"
              >
                <motion.div
                  className="overflow-hidden h-64"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700"
                    loading="lazy"
                    decoding="async"
                  />
                </motion.div>
                <motion.div
                  className="p-6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.div
                    className="inline-flex rounded-full bg-primary/[0.08] px-4 py-2 text-sm font-medium text-primary"
                    whileHover={{ backgroundColor: 'rgba(20, 102, 120, 0.12)' }}
                  >
                    {item.title}
                  </motion.div>
                </motion.div>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
