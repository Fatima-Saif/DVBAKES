import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import './Footer.css'

// Organic drifting ingredients spanning the ENTIRE <footer> height & width
const FALLING_ELEMENTS = [
  { id: 'dough', label: 'Sourdough', src: '/images/toppings/dough.webp', w: 415, h: 420, cls: 'el-dough', dur: '8.6s', delay: '-1.2s', sway: '22px', spin: '28deg', dir: 'down', depth: 'front' },
  { id: 'tomato', label: 'Tomato', src: '/images/toppings/tomato.webp', w: 420, h: 236, cls: 'el-tomato', dur: '6.8s', delay: '-3.4s', sway: '-26px', spin: '-34deg', dir: 'up', depth: 'front' },
  { id: 'pepperoni', label: 'Pepperoni', src: '/images/toppings/pepperoni.webp', w: 420, h: 376, cls: 'el-pepperoni', dur: '7.4s', delay: '-5.1s', sway: '18px', spin: '38deg', dir: 'down', depth: 'back' },
  { id: 'peppers', label: 'Peppers', src: '/images/toppings/peppers.webp', w: 420, h: 397, cls: 'el-peppers', dur: '9.1s', delay: '-2.3s', sway: '-24px', spin: '-26deg', dir: 'up', depth: 'front' },
  { id: 'mushroom', label: 'Mushroom', src: '/images/toppings/mushroom.webp', w: 420, h: 385, cls: 'el-mushroom', dur: '6.5s', delay: '-4.8s', sway: '20px', spin: '32deg', dir: 'down', depth: 'front' },
  { id: 'onion', label: 'Red Onion', src: '/images/toppings/onion.webp', w: 420, h: 376, cls: 'el-onion', dur: '8.2s', delay: '-0.9s', sway: '-28px', spin: '-36deg', dir: 'up', depth: 'back' },
  { id: 'jalapeno', label: 'Jalapeño', src: '/images/toppings/jalapeno.webp', w: 417, h: 420, cls: 'el-jalapeno', dur: '7.1s', delay: '-6.0s', sway: '24px', spin: '42deg', dir: 'down', depth: 'front' },
  { id: 'olives', label: 'Black Olives', src: '/images/toppings/olives.webp', w: 419, h: 420, cls: 'el-olives', dur: '7.9s', delay: '-3.7s', sway: '-20px', spin: '-30deg', dir: 'up', depth: 'back' },
  { id: 'arugula', label: 'Arugula', src: '/images/toppings/arugula.webp', w: 419, h: 420, cls: 'el-arugula', dur: '9.4s', delay: '-1.8s', sway: '26px', spin: '24deg', dir: 'down', depth: 'front' },
  { id: 'pineapple', label: 'Pineapple', src: '/images/toppings/pineapple.webp', w: 420, h: 299, cls: 'el-pineapple', dur: '7.2s', delay: '-4.3s', sway: '-18px', spin: '-32deg', dir: 'up', depth: 'front' },
]

const Footer = () => {
  const [poppedId, setPoppedId] = useState(null)
  const footerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start 95%', 'end 100%'],
  })
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 18,
    mass: 0.45,
  })

  const wordmarkY = useTransform(smoothProgress, [0, 0.5], [70, 0])
  const wordmarkScale = useTransform(smoothProgress, [0, 0.5], [0.92, 1])
  const wordmarkOpacity = useTransform(smoothProgress, [0, 0.25], [0.25, 1])

  const jumpTo = (id) => {
    if (window.__lenis) {
      window.__lenis.scrollTo(`#${id}`, { offset: 0, duration: 1.15 })
    } else {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handlePop = (id) => {
    setPoppedId(id)
    setTimeout(() => setPoppedId((cur) => (cur === id ? null : cur)), 600)
  }

  return (
    <footer className="crav-footer" ref={footerRef}>
      {/* Full-footer organic falling/rising ingredient layer (weaves behind & in front of DVBAKES) */}
      <div className="crav-scatter-layer" aria-label="Animated pizza ingredients">
        {FALLING_ELEMENTS.map((item) => {
          const isPopped = poppedId === item.id
          return (
            <div
              key={item.id}
              className={`scatter-slot ${item.cls} depth-${item.depth} dir-${item.dir}`}
              style={{
                '--fall-dur': item.dur,
                '--fall-delay': item.delay,
                '--fall-sway': item.sway,
                '--fall-spin': item.spin,
              }}
            >
              <motion.button
                type="button"
                className="scatter-btn"
                aria-label={item.label}
                onClick={() => handlePop(item.id)}
                animate={isPopped ? { scale: 1.32 } : { scale: 1 }}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.86 }}
                transition={{ type: 'spring', stiffness: 360, damping: 14 }}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  width={item.w}
                  height={item.h}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
                <span className="scatter-tip">{item.label}</span>
              </motion.button>
            </div>
          )
        })}
      </div>

      <div className="crav-footer-inner">
        <div className="crav-footer-meta">
          <p className="crav-meta-tag">72-HR SOURDOUGH &middot; 800°F STONE DECK &middot; EST. 2011</p>

          <nav className="crav-meta-links" aria-label="Footer navigation">
            <button type="button" onClick={() => jumpTo('hero')}>Home</button>
            <button type="button" onClick={() => jumpTo('menu')}>Menu</button>
            <button type="button" onClick={() => jumpTo('story')}>Story</button>
            <button type="button" onClick={() => jumpTo('delivery')}>Delivery</button>
            <button type="button" onClick={() => jumpTo('visit')}>Visit</button>
          </nav>
        </div>

        <div className="crav-poster-stage">
          <motion.div
            className="crav-sticker-wrap"
            style={{ y: wordmarkY, scale: wordmarkScale, opacity: wordmarkOpacity }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1400 320"
              className="crav-sticker-svg"
              preserveAspectRatio="xMidYMid meet"
              role="presentation"
            >
              <text
                x="700"
                y="246"
                textAnchor="middle"
                className="crav-sticker-text"
              >
                DVBAKES
              </text>
            </svg>
          </motion.div>
        </div>

        <div className="crav-footer-bottom">
          <p className="crav-copy">&copy; {new Date().getFullYear()} DvBakes. All rights reserved.</p>
          <p className="crav-powered">
            Powered by{' '}
            <a
              href="https://falconface.com"
              target="_blank"
              rel="noopener noreferrer"
              className="crav-falcon-link"
            >
              falconface.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
