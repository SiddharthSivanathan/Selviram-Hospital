// Gold-framed doctor portrait or initials medallion.

function initials(name) {
  const cleaned = name
    .replace(/^Dr\.?\s*/i, '')
    .replace(/\(.*?\)\s*/g, '')
    .trim()
  const parts = cleaned.split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'D'
  if (parts.length === 1) return parts[0][0].toUpperCase()
  // For "K. Vignesh" -> KV, for "Ganesan G. Ram" -> GR
  const first = parts[0].replace(/\./g, '')[0] || ''
  const last = parts[parts.length - 1].replace(/\./g, '')[0] || ''
  return (first + last).toUpperCase()
}

export default function DoctorMedallion({
  name,
  image,
  imagePosition,
  size = 'md',
  tone = 'dark',
}) {
  const sizes = {
    sm: 'w-16 h-16 text-lg',
    md: 'w-24 h-24 text-2xl',
    lg: 'w-36 h-36 text-4xl',
    xl: 'w-48 h-48 text-5xl',
  }
  const baseClasses =
    tone === 'light'
      ? 'bg-gradient-to-br from-ivory to-[#F0E7D0] text-primary'
      : 'bg-gradient-to-br from-primary to-primary-700 text-accent'

  return (
    <div className={`relative ${sizes[size]} shrink-0`}>
      {/* outer gold hairline ring */}
      <div className="absolute -inset-1.5 rounded-full border border-accent/35" />
      {/* inner disc */}
      <div
        className={`relative w-full h-full rounded-full overflow-hidden grid place-items-center font-display ${baseClasses}`}
      >
        {image ? (
          <img
            src={image}
            alt={`${name} portrait`}
            className="absolute inset-0 h-full w-full object-cover"
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <>
            <span
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.18),transparent_55%)]"
            />
            <span
              aria-hidden
              className="absolute inset-2 rounded-full border border-accent/25"
            />
            <span className="relative tracking-wide italic">{initials(name)}</span>
            <svg
              aria-hidden
              viewBox="0 0 48 48"
              className="absolute bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 opacity-70"
            >
              <path
                d="M24 14c1.5 4.5 4.5 7.5 7.5 9-3 1.5-6 4.5-7.5 9-1.5-4.5-4.5-7.5-7.5-9 3-1.5 6-4.5 7.5-9z"
                fill="currentColor"
              />
            </svg>
          </>
        )}
      </div>
    </div>
  )
}
