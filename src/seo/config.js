// Hospital-wide SEO constants. Single source of truth for NAP, brand, geo.

export const SITE = {
  name: 'Selviram Hospitals',
  legalName: 'Selviram Hospitals',
  tagline: 'Care You Deserve',
  url: 'https://www.selviramhospitals.in', // update with real production URL
  logo: '/selviram-logo.png',
  heroImage: '/hero-image.jpg',
  themeColor: '#0D5C63',
  description:
    'Selviram Hospitals, Melur — a multi-specialty hospital in Madurai District, Tamil Nadu. 13 senior specialists across fertility, surgery, cardiology, neurology and more. Open 24 hours.',
  shortDescription:
    'Multi-specialty hospital in Melur, Madurai — 24/7 emergency care, fertility, surgery, cardiology and more.',
  founded: '1996',
  // Address (single source of NAP)
  address: {
    streetAddress: '294/301, Alagar Kovil Road',
    addressLocality: 'Melur',
    addressRegion: 'Tamil Nadu',
    postalCode: '625106',
    addressCountry: 'IN',
    addressCountryFull: 'India',
    addressDistrict: 'Madurai',
    fullSingleLine:
      '294/301, Alagar Kovil Rd, Melur, Madurai District, Tamil Nadu 625106, India',
  },
  // Geo (approximate — update to your exact lat/lng)
  geo: {
    latitude: 10.0289,
    longitude: 78.3393,
  },
  phone: '+918668190464',
  phoneDisplay: '8668190464 / 8489449900',
  // whatsapp removed — site is phone-call only
  phoneSecondary: '+918668190464',
  email: 'care@selviramhospitals.in',
  openingHours: 'Mo-Su 00:00-23:59', // 24/7
  language: 'en-IN',
  locale: 'en_IN',
  twitterHandle: '@selviramhospitals',
  socialLinks: [
    'https://www.facebook.com/selviramhospitals',
    'https://www.instagram.com/selviramhospitals',
    'https://www.youtube.com/@selviramhospitals',
  ],
  // Areas served — local SEO signals
  areasServed: [
    'Melur',
    'Madurai',
    'Alanganallur',
    'Kottampatti',
    'Othakadai',
    'Sivagangai',
    'Madurai District',
    'Tamil Nadu',
  ],
}

// Per-route SEO config
export const PAGES = {
  '/': {
    title:
      'Best Multi-Specialty Hospital in Melur · 24/7 Care | Selviram Hospitals',
    description:
      'Selviram Hospitals — the best multi-specialty hospital in Melur, Madurai District. 13 senior specialists, 24-hour emergency care, fertility, surgery, cardiology. Book online.',
    keywords: [
      'hospital in Melur',
      'best hospital Melur',
      'multi specialty hospital Melur',
      'Selviram Hospitals',
      'hospital near Madurai',
      '24 hours hospital Melur',
      'emergency hospital Melur',
      'fertility center Melur',
      'cardiologist Melur',
      'orthopaedic surgeon Melur',
    ],
    breadcrumb: [{ name: 'Home', url: '/' }],
  },
  '/about': {
    title: 'About Selviram Hospitals · Trusted Healthcare in Melur, Madurai',
    description:
      'Founded in 1996, Selviram Hospitals is a senior-led multi-specialty hospital in Melur, Tamil Nadu. Learn our story, values and accreditations.',
    keywords: [
      'about Selviram Hospitals',
      'trusted hospital Melur',
      'hospital story Melur',
      'best healthcare Madurai',
      'private hospital Tamil Nadu',
    ],
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'About', url: '/about' },
    ],
  },
  '/services': {
    title: 'Medical Services · Fertility, Surgery & More | Selviram Hospitals',
    description:
      'Comprehensive medical services at Selviram Hospitals, Melur — fertility (IUI, IVF), laparoscopy, general surgery, orthopaedics, prenatal care and a community OPD from ₹100.',
    keywords: [
      'medical services Melur',
      'IVF Melur',
      'IUI Melur',
      'laparoscopic surgery Melur',
      'orthopaedic OPD Melur',
      'prenatal care Madurai',
      'fertility treatment Tamil Nadu',
    ],
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
    ],
  },
  '/doctors': {
    title: 'Best Specialist Doctors in Melur · 12 Senior Consultants | Selviram',
    description:
      'Meet our 12 senior specialists across fertility, orthopaedics, cardiology, neurology, gastroenterology, pulmonology, psychiatry, nephrology, dermatology and ENT.',
    keywords: [
      'best doctors Melur',
      'specialist doctors Madurai',
      'senior consultants Selviram',
      'cardiologist near me',
      'neurologist Madurai',
      'dermatologist Melur',
      'gastroenterologist Madurai',
      'nephrologist Tamil Nadu',
      'ENT surgeon Melur',
      'fertility specialist Madurai',
    ],
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Doctors', url: '/doctors' },
    ],
  },
  '/reviews': {
    title: 'Patient Reviews · 4.8★ on Google | Selviram Hospitals, Melur',
    description:
      '13 verified Google reviews · 4.8 average. Read what families across Melur and Madurai say about their experience at Selviram Hospitals.',
    keywords: [
      'Selviram Hospitals reviews',
      'best hospital reviews Melur',
      'google reviews hospital Madurai',
      'patient testimonials Melur',
    ],
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Reviews', url: '/reviews' },
    ],
  },
  '/contact': {
    title: 'Contact Us · Call 084894 49900 | Selviram Hospitals, Melur',
    description:
      'Call 8668190464 / 8489449900 · Visit 294/301 Alagar Kovil Rd, Melur, Tamil Nadu 625106. Speak to our 24-hour reception for consultations and emergency care.',
    keywords: [
      'contact Selviram Hospitals',
      'book appointment Melur hospital',
      'hospital phone Melur',
      'hospital phone number Melur',
      'hospital address Melur Madurai',
    ],
    breadcrumb: [
      { name: 'Home', url: '/' },
      { name: 'Contact', url: '/contact' },
    ],
  },
}
