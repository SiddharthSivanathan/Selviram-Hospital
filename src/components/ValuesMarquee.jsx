const values = [
  'Compassionate Care',
  'Modern Reproductive Medicine',
  'Ethical Practice',
  'Personalised Protocols',
  'Boutique Hospital',
  'Holistic Wellness',
  'Open 24 Hours',
  'Transparent Pricing',
  'Orthopedic Care',
  'Intensive Care Unit',
  'Dialysis Centre',
  'Emergency Ward',
]

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-accent shrink-0">
      <path d="M12 2l1.5 7.5L21 11l-7.5 1.5L12 20l-1.5-7.5L3 11l7.5-1.5L12 2z" fill="currentColor" />
    </svg>
  )
}

export default function ValuesMarquee() {
  const items = [...values, ...values]
  return (
    <div className="py-8 md:py-10 bg-primary text-white overflow-hidden">
      <div className="marquee-track flex items-center gap-12">
        {items.map((v, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="font-display italic text-2xl md:text-3xl whitespace-nowrap">
              {v}
            </span>
            <Star />
          </div>
        ))}
      </div>
    </div>
  )
}
