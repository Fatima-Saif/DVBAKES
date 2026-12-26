import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import './Navbar.css'

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'story', label: 'Story' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'visit', label: 'Visit' },
]

const Navbar = ({ bagCount, onOpenBag }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.__lenis?.stop()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.__lenis?.start()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const jumpTo = (id) => {
    setMenuOpen(false)
    setTimeout(() => {
      if (window.__lenis) {
        window.__lenis.scrollTo(`#${id}`, { offset: 0, duration: 1.15 })
      } else {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, menuOpen ? 220 : 0)
  }

  return (
    <>
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />

      <header className={`crav-navbar ${scrolled && !menuOpen ? 'scrolled' : ''}`}>
        <div className="crav-navbar-inner">
          <motion.button
            type="button"
            className="crav-wordmark"
            onClick={() => jumpTo('hero')}
            whileHover={{ rotate: -2, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            aria-label="DvBakes Home"
          >
            DVBAKES
          </motion.button>

          <div className="crav-nav-right">
            <motion.button
              type="button"
              className="crav-bag-btn"
              onClick={() => {
                setMenuOpen(false)
                onOpenBag()
              }}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.94 }}
              aria-label={`Open order bag, ${bagCount} items`}
            >
              <span>Bag</span>
              <motion.span
                key={bagCount}
                className="crav-bag-count"
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 18 }}
              >
                {bagCount}
              </motion.span>
            </motion.button>

            <motion.button
              type="button"
              className={`crav-menu-toggle ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen((v) => !v)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.94 }}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="side-nav-drawer"
            >
              <span className="toggle-label">{menuOpen ? 'Close' : 'Menu'}</span>
              <span className="toggle-dots" aria-hidden="true">
                <span />
                <span />
              </span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Blurred page backdrop + right-side slide-out playful drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="nav-blur-backdrop"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />

            <motion.aside
              id="side-nav-drawer"
              className="nav-overlay"
              data-lenis-prevent
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            >
              <div className="overlay-inner">
                <div className="drawer-head">
                  <span className="drawer-kicker">Explore</span>
                  <button
                    type="button"
                    className="drawer-close-btn"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <nav className="overlay-nav" aria-label="Side drawer navigation">
                  <ul>
                    {NAV_ITEMS.map((item, idx) => (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, x: 28 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 16 }}
                        transition={{
                          delay: 0.08 + idx * 0.05,
                          duration: 0.32,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <button
                          type="button"
                          className="overlay-link"
                          onClick={() => jumpTo(item.id)}
                        >
                          <span className="overlay-num">0{idx + 1}</span>
                          <span className="overlay-text">{item.label}</span>
                        </button>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <div className="overlay-bottom">
                  <p>Tue – Sun &middot; 12 PM – 11 PM</p>
                  <p className="overlay-powered">
                    Powered by{' '}
                    <a
                      href="https://falconface.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      falconface.com
                    </a>
                  </p>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
