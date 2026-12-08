import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'

const highlights = [
  {
    title: 'IVF & Fertility Care',
    description:
      'Advanced IVF and assisted reproductive care with a dedicated embryology laboratory, personalised treatment protocols and continuous support throughout the fertility journey.',
    image: '/facilities/ivf-lab.jpg',
    imgClass: 'aspect-[3/2]',
    badge: 'Reproductive medicine',
  },
  {
    title: 'Gynaecology & Women’s Health',
    description:
      'Comprehensive gynaecological care for preventive health, fertility support, pregnancy care and minimally invasive surgery at every stage of a woman’s life.',
    image: '/facilities/laparoscopic-surgery.jpg',
    badge: 'Women’s care',
  },
  {
    title: 'Neonatal Intensive Care Unit (NICU & PICU)',
    description:
      'State-of-the-art neonatal and paediatric critical care led by Dr. Naresh, Senior Consultant Pediatrician and Neonatologist, as Chief of NICU & PICU, with continuous monitoring, gentle treatment and family-centred support.',
    image: '/facilities/nicu-picu.jpg',
    badge: 'Dedicated newborn care',
    partnerLogo: '/facilities/bubbles-childrens-hospital.png',
    partnerName: 'Bubbles Children’s Hospital, Madurai',
  },
  {
    title: 'Orthopaedic Care',
    description:
      'Specialist care for bones, joints and spine conditions, including fractures, sports injuries, arthritis and joint replacement, supported by digital imaging and rehabilitation.',
    image: '/facilities/ct-scan.jpg',
    badge: 'Bone & joint care',
  },
  {
    title: 'Nephrology & Dialysis',
    description:
      'Consultation and supervised haemodialysis care for kidney disease, supported by experienced nephrology specialists and trained renal nursing teams.',
    image: '/facilities/dialysis-unit.jpg',
    badge: 'Kidney care',
  },
  {
    title: 'Urology',
    description:
      'Medical and surgical care for kidney, bladder, urinary tract and male reproductive conditions, including stone disease and minimally invasive urological procedures.',
    image: '/facilities/endoscopy-suite.jpg',
    badge: 'Urinary tract care',
  },
  {
    title: 'Neurosurgery',
    description:
      'Specialist surgical assessment and care for neurological trauma, spinal conditions and complex brain disorders, supported by advanced imaging and a multidisciplinary team.',
    image: '/facilities/neuro-microscope.jpg',
    badge: 'Brain & spine surgery',
  },
  {
    title: 'Cardiology & Cardiac Care Unit',
    description:
      'Comprehensive cardiac diagnostics and treatment with advanced monitoring systems, interventional procedures, and expert cardiologists providing specialized patient care.',
    image: '/facilities/cardiology-ccu.jpg',
    badge: 'Heart health excellence',
  },
]

const technologyGallery = [
  { title: 'MRI Imaging', image: '/facilities/mri-machine.jpg' },
  { title: 'Laboratory Diagnostics', image: '/facilities/lab-diagnostics.jpg' },
  { title: 'IVF Embryology', image: '/facilities/ivf-embryology.jpg' },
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
                    className={`w-full aspect-[3/2] object-cover transition-transform duration-500 hover:scale-110 ${item.imgClass ?? ''}`}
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
                {item.partnerLogo && (
                  <div className="relative isolate overflow-hidden rounded-2xl border border-sky-200/70 bg-gradient-to-br from-white via-sky-50/80 to-pink-50/70 p-5 sm:p-6">
                    <span aria-hidden className="absolute -right-3 -top-5 -z-10 h-24 w-24 rounded-full border border-sky-300/50" />
                    <span aria-hidden className="absolute right-10 top-8 -z-10 h-3 w-3 rounded-full bg-pink-300/50" />
                    <span aria-hidden className="absolute bottom-3 right-20 -z-10 h-5 w-5 rounded-full bg-sky-200/60" />
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/65">
                          In association with
                        </p>
                        <p className="mt-1 font-display text-lg text-primary">
                          {item.partnerName}
                        </p>
                      </div>
                      <img
                        src={item.partnerLogo}
                        alt={`${item.partnerName} logo`}
                        className="h-auto w-48 max-w-full object-contain sm:w-52"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                )}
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
            className="mt-10 flex flex-wrap justify-center gap-6"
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
                className="group w-full sm:w-[calc(50%-0.75rem)] xl:w-[calc(33.333%-1rem)] overflow-hidden rounded-[2rem] border border-black/[0.06] bg-white shadow-card cursor-pointer"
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
