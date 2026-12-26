import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import './PizzaCursor.css'

const PizzaCursor = () => {
  const [active, setActive] = useState(false)
  const [visible, setVisible] = useState(false)
  const [mode, setMode] = useState('default') // 'default' | 'pointer' | 'pizza' | 'pressed' | 'input'
  const [onRed, setOnRed] = useState(false)
  const [bursts, setBursts] = useState([])

  // Instant 0-lag coordinates for the primary pizza slice pointer
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  // Soft trailing spring for the outer ring only
  const trailX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.4 })
  const trailY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.4 })

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    let enabled = false

    const enableCursor = () => {
      if (enabled) return
      enabled = true
      setActive(true)
      document.body.classList.add('pizza-cursor-active')
    }

    const resolveState = (target) => {
      if (!target || !target.closest) {
        setMode('default')
        setOnRed(false)
        return
      }
      setOnRed(Boolean(target.closest('.nav-overlay, .marquee-bar, .crav-menu-toggle:not(.open), .order-btn, .footer-order-btn, .visit-submit-btn, .bag-checkout-btn')))

      if (target.closest('input, textarea, select')) {
        setMode('input')
      } else if (target.closest('.pizza-ring, .menu-img-box, .scatter-btn')) {
        setMode('pizza')
      } else if (target.closest('button, a, [role="button"], [role="tab"]')) {
        setMode('pointer')
      } else {
        setMode('default')
      }
    }

    const onPointerMove = (e) => {
      // Only activate for mouse/pen — never touch screens (works even on Windows touch laptops!)
      if (e.pointerType === 'touch') {
        if (enabled) {
          enabled = false
          setActive(false)
          setVisible(false)
          document.body.classList.remove('pizza-cursor-active')
        }
        return
      }

      enableCursor()
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      resolveState(e.target)
    }

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') return
      if (e.target && e.target.closest && e.target.closest('input, textarea, select')) return
      setMode('pressed')
      const id = Date.now() + Math.random()
      setBursts((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }])
      setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id))
      }, 480)
    }

    const onPointerUp = (e) => {
      if (e.pointerType === 'touch') return
      resolveState(e.target)
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => {
      if (enabled) setVisible(true)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointerup', onPointerUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      document.body.classList.remove('pizza-cursor-active')
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [x, y])

  if (!active) return null

  const showCustom = visible && mode !== 'input'

  return (
    <>
      {/* Subtle trailing ring (never blocks clicks or covers toppings) */}
      <motion.div
        className={`pizza-cursor-trail mode-${mode} ${onRed ? 'on-red' : ''}`}
        style={{ x: trailX, y: trailY, opacity: showCustom ? 1 : 0 }}
        aria-hidden="true"
      >
        <span className="cursor-ring-circle" />
        {mode === 'pizza' && <span className="cursor-slice-pill">SLICE</span>}
      </motion.div>

      {/* Instant 0-lag pizza-slice pointer with exact tip hotspot */}
      <motion.div
        className={`pizza-cursor-main mode-${mode} ${onRed ? 'on-red' : ''}`}
        style={{ x, y, opacity: showCustom ? 1 : 0 }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 32 32" className="cursor-slice-svg">
          {/* Outer white sticker halo for contrast on dark/red/white */}
          <path
            d="M2 2 L28 11 A27 27 0 0 1 11 28 Z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Golden cheese slice */}
          <path
            d="M2 2 L28 11 A27 27 0 0 1 11 28 Z"
            fill="#F4B942"
            stroke="#151210"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Browned crust arc */}
          <path
            d="M27.5 11.4 A26.5 26.5 0 0 1 11.4 27.5"
            fill="none"
            stroke="#C97A2B"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M28 11 A27 27 0 0 1 11 28"
            fill="none"
            stroke="#151210"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Pepperoni + basil dot */}
          <circle cx="12.5" cy="11.5" r="2.8" fill="#DC2626" stroke="#151210" strokeWidth="1" />
          <circle cx="19" cy="17.5" r="2.4" fill="#DC2626" stroke="#151210" strokeWidth="1" />
          <circle cx="13.8" cy="20.2" r="1.7" fill="#16A34A" />
        </svg>
      </motion.div>

      {/* Playful click crumb pop */}
      <AnimatePresence>
        {bursts.map((b) => (
          <div
            key={b.id}
            className="pizza-click-burst"
            style={{ left: b.x, top: b.y }}
            aria-hidden="true"
          >
            {[
              { dx: -16, dy: -14, color: '#DC2626', size: 6 },
              { dx: 16, dy: -12, color: '#16A34A', size: 5.5 },
              { dx: -12, dy: 14, color: '#F4B942', size: 6 },
              { dx: 15, dy: 12, color: '#DC2626', size: 5.5 },
            ].map((dot, idx) => (
              <motion.span
                key={idx}
                className="burst-crumb"
                style={{
                  width: dot.size,
                  height: dot.size,
                  backgroundColor: dot.color,
                }}
                initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                animate={{ x: dot.dx, y: dot.dy, scale: 0.15, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.42, ease: 'easeOut' }}
              />
            ))}
          </div>
        ))}
      </AnimatePresence>
    </>
  )
}

export default PizzaCursor
