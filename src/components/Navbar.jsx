import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { resume } from '../data/index'

const NAV_ITEMS = [
  { label: 'About',           href: '#about' },
  { label: 'Projects',        href: '#projects' },
  { label: 'Profiles',        href: '#profiles' },
  { label: 'Skills',          href: '#skills' },
  { label: 'Resume',          href: '#resume' },
  { label: 'Contact',         href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [active, setActive]       = useState('')
  const [open, setOpen]           = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isHome) return
    const ids = NAV_ITEMS.map(n => n.href.slice(1))
    const observer = new IntersectionObserver(
      entries => {
        const vis = entries.filter(e => e.isIntersecting)
        if (vis.length) setActive(`#${vis[0].target.id}`)
      },
      { threshold: 0.35 }
    )
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [isHome])

  const handleClick = (href) => {
    setOpen(false)
    if (!isHome) { navigate('/'); setTimeout(() => scroll(href), 100); return }
    scroll(href)
  }

  const scroll = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-bg/90 backdrop-blur-md border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-sm font-semibold text-text tracking-tight hover:text-white transition-colors">
            Yadunandan<span className="text-primary">.</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(item => (
              <button
                key={item.href}
                onClick={() => handleClick(item.href)}
                className={`relative px-3 py-1.5 text-sm rounded-md transition-colors duration-200 ${
                  active === item.href && isHome
                    ? 'text-white'
                    : 'text-muted hover:text-text'
                }`}
              >
                {active === item.href && isHome && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 bg-surface rounded-md"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Right */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={resume.path}
              download={resume.filename}
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-primary hover:bg-primary-light text-white rounded-lg transition-colors duration-200"
            >
              <Download size={14} />
              Resume
            </a>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden text-muted hover:text-text p-1 transition-colors" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-16 z-40 bg-bg/95 backdrop-blur-md border-b border-border md:hidden"
          >
            <nav className="flex flex-col px-6 py-4 gap-1">
              {NAV_ITEMS.map(item => (
                <button
                  key={item.href}
                  onClick={() => handleClick(item.href)}
                  className="text-left px-3 py-2.5 text-sm text-muted hover:text-text hover:bg-surface rounded-lg transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <a
                href={resume.path}
                download={resume.filename}
                className="mt-2 flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-white bg-primary rounded-lg"
              >
                <Download size={14} />
                Download Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
