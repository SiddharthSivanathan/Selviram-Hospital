// JSON-LD generators. Each function returns a plain object — render as
// <script type="application/ld+json">{JSON.stringify(...)}</script>

import { SITE, PAGES } from './config.js'
import { doctors } from '../data/doctors.js'
import { reviews, reviewSummary } from '../data/reviews.js'
import { services } from '../data/services.js'

const abs = (path = '') => `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': abs('#organization'),
    name: SITE.legalName,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: {
      '@type': 'ImageObject',
      url: abs(SITE.logo),
      width: 400,
      height: 400,
    },
    foundingDate: SITE.founded,
    sameAs: SITE.socialLinks,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.phone,
      contactType: 'customer service',
      availableLanguage: ['en', 'ta'],
      areaServed: 'IN',
    },
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': abs('#website'),
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    inLanguage: SITE.language,
    publisher: { '@id': abs('#organization') },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function hospitalSchema() {
  const aggregateRating = {
    '@type': 'AggregateRating',
    ratingValue: reviewSummary.average,
    reviewCount: reviewSummary.total,
    bestRating: 5,
    worstRating: 1,
  }

  const medicalSpecialties = Array.from(
    new Set(doctors.map((d) => d.speciality))
  )

  const physicianRefs = doctors.map((d) => ({
    '@type': 'Physician',
    '@id': abs(`#physician-${d.id}`),
    name: d.name,
    medicalSpecialty: d.speciality,
    jobTitle: d.designation,
  }))

  return {
    '@context': 'https://schema.org',
    '@type': ['Hospital', 'MedicalOrganization', 'LocalBusiness'],
    '@id': abs('#hospital'),
    name: SITE.name,
    alternateName: 'Selviram Multispecialty Hospital',
    description: SITE.description,
    url: SITE.url,
    logo: abs(SITE.logo),
    image: [abs(SITE.heroImage), abs(SITE.logo)],
    telephone: SITE.phone,
    email: SITE.email,
    foundingDate: SITE.founded,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.streetAddress,
      addressLocality: SITE.address.addressLocality,
      addressRegion: SITE.address.addressRegion,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    areaServed: SITE.areasServed.map((a) => ({
      '@type': 'Place',
      name: a,
    })),
    sameAs: SITE.socialLinks,
    medicalSpecialty: medicalSpecialties,
    availableService: services.map((s) => ({
      '@type': 'MedicalProcedure',
      name: s.title,
      description: s.short,
    })),
    physician: physicianRefs,
    aggregateRating,
    hasMap: `https://www.google.com/maps?q=Selviram+Hospitals+Melur`,
    isAcceptingNewPatients: true,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE.phone,
        contactType: 'emergency',
        availableLanguage: ['en', 'ta'],
        hoursAvailable: 'Mo-Su 00:00-23:59',
      },
      {
        '@type': 'ContactPoint',
        telephone: SITE.phone,
        contactType: 'appointment',
        availableLanguage: ['en', 'ta'],
      },
    ],
  }
}

export function physicianSchema(d) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': abs(`#physician-${d.id}`),
    name: d.name,
    jobTitle: d.designation,
    medicalSpecialty: d.speciality,
    affiliation: { '@id': abs('#hospital') },
    worksFor: { '@id': abs('#hospital') },
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.streetAddress,
      addressLocality: SITE.address.addressLocality,
      addressRegion: SITE.address.addressRegion,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.addressCountry,
    },
    telephone: SITE.phone,
    availableService: (d.tags || []).map((t) => ({
      '@type': 'MedicalProcedure',
      name: t,
    })),
    hoursAvailable: {
      '@type': 'OpeningHoursSpecification',
      description: `${d.days} · ${d.timing}`,
    },
  }
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.url),
    })),
  }
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  }
}

export function reviewsSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Hospital',
    '@id': abs('#hospital'),
    name: SITE.name,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: reviewSummary.average,
      reviewCount: reviewSummary.total,
      bestRating: 5,
      worstRating: 1,
    },
    review: reviews.map((r) => ({
      '@type': 'Review',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: r.rating,
        bestRating: 5,
        worstRating: 1,
      },
      author: { '@type': 'Person', name: r.name },
      reviewBody: r.text,
      datePublished: '2026-01-01',
    })),
  }
}

export function webPageSchema(pathname) {
  const cfg = PAGES[pathname] || PAGES['/']
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': abs(pathname),
    url: abs(pathname),
    name: cfg.title,
    description: cfg.description,
    inLanguage: SITE.language,
    isPartOf: { '@id': abs('#website') },
    about: { '@id': abs('#hospital') },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: abs(SITE.heroImage),
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', '.eyebrow', 'p'],
    },
  }
}
