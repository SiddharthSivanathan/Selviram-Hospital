import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, ArrowRight } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/medical-services', label: 'Facilities' },
  { to: '/doctors', label: 'Doctors' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
]

function LotusMark({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <path d="M24 8c1.5 4.5 4.5 7.5 7.5 9-3 1.5-6 4.5-7.5 9-1.5-4.5-4.5-7.5-7.5-9 3-1.5 6-4.5 7.5-9z" fill="currentColor"/>
      <path d="M10 22c4.5 0 7.5 1.5 10.5 6-4.5 0-7.5-1.5-10.5-6z" fill="#C9933A"/>
      <path d="M38 22c-4.5 0-7.5 1.5-10.5 6 4.5 0 7.5-1.5 10.5-6z" fill="#C9933A"/>
      <circle cx="24" cy="34" r="2.5" fill="currentColor"/>
    </svg>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <>
      {/* Announcement strip */}
      <div className="hidden md:block fixed top-0 inset-x-0 z-50 bg-primary text-white/85">
        <div className="container-wide flex items-center justify-between h-8 text-[11px] tracking-[0.2em] uppercase font-medium">
          <span className="flex items-center gap-2 opacity-90">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Open 24 Hours · Walk-ins Welcome
          </span>
          <span className="flex items-center gap-4">
            <a href="tel:+919514074745" className="hover:text-accent transition-colors">24/7 Emergency: 9514074745</a>
            <a href="tel:+919514174745" className="hover:text-accent transition-colors">Ambulance: 9514174745</a>
            <span className="text-white/40">·</span>
              <span className="hidden xl:inline">294/301, Alagar Kovil Rd, Melur</span>
          </span>
        </div>
      </div>

      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed md:top-8 top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-ivory/90 backdrop-blur-md border-b border-black/[0.05] shadow-soft'
            : 'bg-transparent'
        }`}
      >
        <div className="container-wide flex items-center justify-between h-20 md:h-24">
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <span className="h-16 md:h-24 w-16 md:w-24 lg:w-36 shrink-0 overflow-hidden flex items-center justify-center">
              <img
                src="/selviram-logo.png"
                alt="Selviram Hospitals logo"
                width="400"
                height="400"
                loading="eager"
                decoding="async"
                className="h-16 md:h-24 lg:h-40 w-auto max-w-none object-contain group-hover:scale-[1.03] transition-transform select-none"
                draggable={false}
              />
            </span>
            <div className="hidden sm:block leading-tight border-l border-black/[0.1] pl-3">
              <div className="font-label text-[9px] tracking-[0.4em] text-accent uppercase">
                Est. 1996
              </div>
              <div className="font-display italic text-primary text-sm mt-0.5">
                Care You Deserve
              </div>
            </div>
          </Link>

          <nav className="hidden xl:flex flex-1 items-center justify-center gap-6 mx-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `relative text-[13px] tracking-[0.12em] uppercase font-medium transition-colors ${
                    isActive ? 'text-primary' : 'text-ink/75 hover:text-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden xl:flex items-center justify-end gap-3 shrink-0 ml-auto">
            <a href="tel:+919514174745" className="inline-flex items-center gap-2 text-sm font-medium text-primary whitespace-nowrap border-b border-accent/40 pb-1 pr-0">
              <span>Ambulance</span>
              <span>9514174745</span>
            </a>
            <a href="tel:+919514074745" className="btn-primary !gap-1.5 !py-2 !px-3 text-xs whitespace-nowrap group">
              <Phone className="w-3 h-3" />
              24/7 Emergency: 9514074745
            </a>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="xl:hidden p-2 -mr-2 ml-auto text-primary"
            aria-label="Toggle menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="xl:hidden overflow-hidden bg-ivory border-t border-black/[0.05]"
            >
              <div className="container-wide py-6 flex flex-col gap-1">
                {links.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    className={({ isActive }) =>
                      `py-3 px-2 rounded-lg text-xl font-display border-b border-black/[0.04] ${
                        isActive ? 'text-primary' : 'text-ink/80'
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
                <a href="tel:+919514074745" className="btn-primary mt-5 self-start">
                  <Phone className="w-4 h-4" />
                  24/7 Emergency: 9514074745
                </a>
                <a href="tel:+919514174745" className="flex items-center gap-2 text-ink/70 mt-3 px-2">
                  <Phone size={16} /> Ambulance: 9514174745
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}
