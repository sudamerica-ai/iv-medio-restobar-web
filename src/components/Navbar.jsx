import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { href: '#inicio',   label: 'Inicio' },
  { href: '#menu',     label: 'Menú' },
  { href: '#galeria',  label: 'Galería' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <>
      <motion.nav
        className={`navbar${scrolled ? ' scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
      >
        <div className="navbar-inner container">
          {/* Brand */}
          <a href="#inicio" className="navbar-brand" onClick={close}>
            <span className="brand-iv">IV</span>
            <span className="brand-medio"> Medio</span>
          </a>

          {/* Desktop links */}
          <ul className="navbar-links">
            {links.map(l => (
              <li key={l.href}>
                <motion.a
                  href={l.href}
                  className="nav-link"
                  whileHover={{ color: '#c9a776' }}
                  transition={{ duration: 0.15 }}
                >
                  {l.label}
                </motion.a>
              </li>
            ))}
            <li>
              <motion.a
                href="https://wa.me/56984871468"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-cta"
                whileHover={{ scale: 1.04, backgroundColor: '#4e1e11' }}
                whileTap={{ scale: 0.97 }}
              >
                Reservar
              </motion.a>
            </li>
          </ul>

          {/* Hamburger */}
          <button
            className="hamburger"
            onClick={() => setOpen(o => !o)}
            aria-label="Menú"
          >
            <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }} />
            <motion.span animate={{ opacity: open ? 0 : 1 }} />
            <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                className="mobile-link"
                onClick={close}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href="https://wa.me/56984871468"
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-cta"
              onClick={close}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: links.length * 0.06 }}
            >
              💬 Reservar por WhatsApp
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
