import { motion } from 'framer-motion'
import SectionHeading from '../SectionHeading.jsx'

const chairman = {
  name: 'Dr. Ganesan',
  designation: 'Founder',
  image: '/dr-ganesan.jpg',
  description: `At Selviram Hospital, we believe that quality healthcare should never be a privilege reserved for a few—it is a fundamental right that every individual deserves. This hospital was founded not merely as a healthcare institution, but as a commitment to serve humanity with compassion, dignity, and integrity.

Our vision has always been to bring advanced, affordable, and ethical medical care to the people of Melur and its surrounding villages, especially farmers, daily wage workers, senior citizens, and families who often struggle to access quality healthcare. We believe that financial limitations should never prevent anyone from receiving the best possible treatment.

Every person who walks through our doors deserves the same level of care, respect, and medical excellence that is available at the country's finest hospitals. Our mission is to ensure that world-class healthcare is accessible close to home, without compromising on compassion or quality.

While every institution must remain sustainable, our greatest purpose has always been service before profit. Selviram Hospital stands as a place where every patient is treated like family, every life is valued equally, and every decision is guided by our unwavering commitment to improving the health and well-being of our community.

— Dr. Ganesan

Founder`,
}

const board = [
  {
    name: 'Dr. Ganesan G. Ram',
    designation: 'Proprietor',
    image: '/leadership/proprietor.jpg',
  },
  {
    name: 'Dr. Gayathri',
    designation: 'Managing Director',
    image: '/leadership/md.jpg',
  },
  {
    name: 'Dr. Vivek',
    designation: 'Chief Executive Officer',
    image: '/leadership/ceo.jpg',
  },
  {
    name: 'Dr. Karthick',
    designation: 'Chief Operating Officer',
    image: '/leadership/coo.jpg',
  },
  {
    name: 'Mr. Jegadeeshan',
    designation: 'Chief Financial Officer',
    image: '/leadership/cfo.jpg',
  },
]

export default function BoardOfDirectors() {
  return (
    <section className="section bg-ivory">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Leadership"
          title="Guided by"
          highlight="experience."
          description="The physicians and stewards who set the direction of Selviram Hospitals — quietly, and with care."
        />

        {/* Chairman feature */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          whileHover={{ y: -4 }}
          className="mt-16 grid lg:grid-cols-12 gap-0 bg-white rounded-[2rem] overflow-hidden border border-black/[0.05] shadow-card"
        >
          <div className="lg:col-span-5 relative aspect-[4/5] lg:aspect-auto lg:min-h-[600px] overflow-hidden bg-primary/[0.05]">
            <img
              src={chairman.image}
              alt={`${chairman.name} — ${chairman.designation}, Selviram Hospitals`}
              width="900"
              height="1100"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-[1.03]"
            />
          </div>
          <div className="lg:col-span-7 p-6 md:p-10 lg:p-12 flex flex-col justify-center">
            <span className="inline-flex items-center justify-center self-start rounded-full bg-accent/10 px-3.5 py-1 text-[0.65rem] uppercase tracking-[0.32em] font-semibold text-accent">
              {chairman.designation}
            </span>
            <h3 className="font-display text-3xl md:text-[2.25rem] mt-3 leading-[1.05] bg-gradient-to-r from-accent via-primary to-primary-700 bg-clip-text text-transparent">
              {chairman.name}
            </h3>
            <div className="mt-4 h-px w-14 rounded-full bg-accent/50" />
            <div className="mt-5 space-y-3 text-ink/70 leading-[1.7] text-[0.9rem] md:text-[0.92rem]">
              {chairman.description
                .split('\n\n')
                .map((p) => p.trim())
                .filter(Boolean)
                .map((paragraph, i) => {
                  const isSignature = paragraph.startsWith('—')
                  const isSignatureTitle =
                    i > 0 &&
                    paragraph.length < 50 &&
                    /Chairman|Director|Managing|Founder/i.test(paragraph)
                  if (isSignature) {
                    return (
                      <p
                        key={i}
                        className="font-display italic text-primary text-[0.98rem] pt-2"
                      >
                        {paragraph}
                      </p>
                    )
                  }
                  if (isSignatureTitle) {
                    return (
                      <p
                        key={i}
                        className="text-[0.65rem] uppercase tracking-[0.3em] text-ink/55 font-medium !mt-1"
                      >
                        {paragraph}
                      </p>
                    )
                  }
                  return <p key={i}>{paragraph}</p>
                })}
            </div>
          </div>
        </motion.article>

        {/* Board grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center max-w-2xl mx-auto"
        >
          <span className="eyebrow gold-divider">Board of Directors</span>
          <h3 className="display-h3 text-primary mt-4 leading-tight">
            The team behind <em className="italic text-accent font-medium">every decision.</em>
          </h3>
        </motion.div>

        <div className="mt-14 flex flex-wrap justify-center gap-6">
          {board.map((member, i) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: i * 0.06, duration: 0.55, ease: 'easeOut' }}
              whileHover={{ y: -6 }}
              className="group w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-white rounded-3xl overflow-hidden border border-black/[0.05] shadow-card hover:shadow-soft transition-shadow"
            >
              <div className="aspect-[4/5] overflow-hidden bg-primary/[0.05]">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.designation}, Selviram Hospitals`}
                  width="800"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover ${member.image === '/leadership/proprietor.jpg' ? 'object-top' : 'object-center'} transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]`}
                />
              </div>
              <div className="p-6 md:p-7">
                <h4 className="font-display text-[1.35rem] text-primary leading-tight">
                  {member.name}
                </h4>
                <div className="mt-3 h-px w-10 bg-accent/60 group-hover:w-16 transition-all duration-500" />
                <p className="mt-3 text-sm text-ink/65 leading-relaxed">
                  {member.designation}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
