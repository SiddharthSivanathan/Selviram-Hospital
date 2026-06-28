import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE, PAGES } from './config.js'
import {
  organizationSchema,
  websiteSchema,
  hospitalSchema,
  webPageSchema,
  breadcrumbSchema,
} from './schemas.js'

const abs = (path = '') => `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`

// Marker so we can identify and remove our own injected tags
const ATTR = 'data-seo-managed'

function setMeta(selector, attr, content) {
  let el = document.head.querySelector(`${selector}[${ATTR}="true"]`)
  if (!el) {
    // No managed tag yet — find any existing static one
    el = document.head.querySelector(selector)
    if (el && !el.hasAttribute(ATTR)) {
      // Mark it as ours so future updates target the same node
      el.setAttribute(ATTR, 'true')
    }
  }
  if (!el) {
    // Create new managed tag
    el = document.createElement(selector.split('[')[0])
    const m = selector.match(/\[(\w+)="([^"]+)"\]/)
    if (m) el.setAttribute(m[1], m[2])
    el.setAttribute(ATTR, 'true')
    document.head.appendChild(el)
  }
  el.setAttribute(attr, content)
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    el.setAttribute(ATTR, 'true')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export default function SEO({
  title,
  description,
  keywords,
  image,
  type = 'website',
  schemas = [],
}) {
  const { pathname } = useLocation()
  const cfg = PAGES[pathname] || PAGES['/']
  const pageTitle = title || cfg.title
  const pageDescription = description || cfg.description
  const pageKeywords = keywords || cfg.keywords
  const pageImage = image || abs(SITE.heroImage)
  const canonical = abs(pathname === '/' ? '' : pathname)

  useEffect(() => {
    // Title
    document.title = pageTitle

    // Standard meta
    setMeta('meta[name="description"]', 'content', pageDescription)
    if (pageKeywords && pageKeywords.length) {
      setMeta('meta[name="keywords"]', 'content', pageKeywords.join(', '))
    }
    setMeta('meta[name="robots"]', 'content', 'index, follow, max-image-preview:large, max-snippet:-1')
    setMeta('meta[name="theme-color"]', 'content', SITE.themeColor)

    // Canonical
    setLink('canonical', canonical)

    // Open Graph
    setMeta('meta[property="og:site_name"]', 'content', SITE.name)
    setMeta('meta[property="og:title"]', 'content', pageTitle)
    setMeta('meta[property="og:description"]', 'content', pageDescription)
    setMeta('meta[property="og:url"]', 'content', canonical)
    setMeta('meta[property="og:image"]', 'content', pageImage)
    setMeta('meta[property="og:type"]', 'content', type)
    setMeta('meta[property="og:locale"]', 'content', SITE.locale)

    // Twitter
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image')
    setMeta('meta[name="twitter:title"]', 'content', pageTitle)
    setMeta('meta[name="twitter:description"]', 'content', pageDescription)
    setMeta('meta[name="twitter:image"]', 'content', pageImage)

    // Geo
    setMeta('meta[name="geo.region"]', 'content', 'IN-TN')
    setMeta('meta[name="geo.placename"]', 'content', 'Melur, Madurai, Tamil Nadu')
    setMeta('meta[name="geo.position"]', 'content', `${SITE.geo.latitude};${SITE.geo.longitude}`)
    setMeta('meta[name="ICBM"]', 'content', `${SITE.geo.latitude}, ${SITE.geo.longitude}`)

    // JSON-LD — remove all previously managed scripts, then re-inject
    document.head
      .querySelectorAll(`script[type="application/ld+json"][${ATTR}="true"]`)
      .forEach((s) => s.remove())

    const allSchemas = [
      organizationSchema(),
      websiteSchema(),
      hospitalSchema(),
      webPageSchema(pathname),
      breadcrumbSchema(cfg.breadcrumb || [{ name: 'Home', url: '/' }]),
      ...schemas,
    ]

    allSchemas.forEach((schema) => {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.setAttribute(ATTR, 'true')
      s.textContent = JSON.stringify(schema)
      document.head.appendChild(s)
    })

    // Cleanup: only remove the JSON-LD we added; leave meta in place
    // (subsequent SEO mounts overwrite the same meta tags by selector)
    return () => {
      document.head
        .querySelectorAll(`script[type="application/ld+json"][${ATTR}="true"]`)
        .forEach((s) => s.remove())
    }
  }, [pathname, pageTitle, pageDescription, pageImage, canonical, type, JSON.stringify(pageKeywords), JSON.stringify(schemas)])

  return null
}
