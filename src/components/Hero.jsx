import React, { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { PIZZAS, formatPrice } from '../data/pizzas'
import './Hero.css'

const LIGHT_BACKGROUNDS = [
  'radial-gradient(circle at 50% 85%, #fbeee5 0%, #fef8f3 48%, #ffffff 100%)',
  'radial-gradient(circle at 50% 85%, #e8f4e9 0%, #f5fbf6 48%, #ffffff 100%)',
  'radial-gradient(circle at 50% 85%, #faeedc 0%, #fef9f1 48%, #ffffff 100%)',
  'radial-gradient(circle at 50% 85%, #fbe8e8 0%, #fef6f6 48%, #ffffff 100%)',
  'radial-gradient(circle at 50% 85%, #eef2e2 0%, #f9faf4 48%, #ffffff 100%)',
  'radial-gradient(circle at 50% 85%, #f9eae2 0%, #fef7f3 48%, #ffffff 100%)',
  'radial-gradient(circle at 50% 85%, #faf1da 0%, #fefaf0 48%, #ffffff 100%)',
]

const Hero = ({ onAddToBag }) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [rotation, setRotation] = useState(0)
  const [justAdded, setJustAdded] = useState(false)
  const touchStartX = useRef(null)
  const heroRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const leftParallax = useTransform(scrollYProgress, [0, 1], [0, -70])
  const rightParallax = useTransform(scrollYProgress, [0, 1], [0, -95])
  const pizzaRise = useTransform(scrollYProgress, [0, 1], [0, -32])

  const move = useCallback((dir) => {
    const dirSign = dir === 'right' ? 1 : -1
    setRotation((prev) => prev + dirSign * 60)
    setActiveIndex((prev) => (prev + dirSign + PIZZAS.length) % PIZZAS.length)
  }, [])

  const selectPizza = (idx) => {
    if (idx === activeIndex) return
    const diff = idx - activeIndex
    setRotation((prev) => prev + diff * 60)
    setActiveIndex(idx)
  }

  useEffect(() => {
    PIZZAS.forEach((p) => {
      [p.img, p.leftImg, p.rightImg].forEach((src) => {
        const img = new Image()
        img.src = src
      })
    })
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      if (e.key === 'ArrowLeft') move('left')
      if (e.key === 'ArrowRight') move('right')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [move])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 40) {
      move(diff > 0 ? 'right' : 'left')
    }
    touchStartX.current = null
  }

  const current = PIZZAS[activeIndex]

  const handleOrder = () => {
    onAddToBag(current)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1200)
  }

  const scrollToMenu = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo('#menu', { offset: 0, duration: 1.1 })
    } else {
      const el = document.getElementById('menu')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero"
      aria-label="Featured sourdough pizzas"
    >
      <motion.div
        className="hero-bg"
        animate={{ background: LIGHT_BACKGROUNDS[activeIndex] }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
      />

      {/* Playful floating + scroll-parallax side toppings */}
      <motion.div className="floating-wrap left-side" style={{ y: leftParallax }}>
        <motion.img
          key={current.leftImg}
          src={current.leftImg}
          alt=""
          aria-hidden="true"
          className="floating-ingredient"
          initial={{ y: -36, opacity: 0, rotate: -30, scale: 0.9 }}
          animate={{ y: [0, -10, 0], opacity: 0.88, rotate: -22, scale: 1 }}
          transition={{
            opacity: { duration: 0.45 },
            scale: { type: 'spring', stiffness: 200, damping: 16 },
            rotate: { type: 'spring', stiffness: 180, damping: 18 },
            y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
      </motion.div>

      <motion.div className="floating-wrap right-side" style={{ y: rightParallax }}>
        <motion.img
          key={current.rightImg}
          src={current.rightImg}
          alt=""
          aria-hidden="true"
          className="floating-ingredient"
          initial={{ y: -36, opacity: 0, rotate: 28, scale: 0.9 }}
          animate={{ y: [0, 12, 0], opacity: 0.88, rotate: 20, scale: 1 }}
          transition={{
            opacity: { duration: 0.45, delay: 0.06 },
            scale: { type: 'spring', stiffness: 200, damping: 16, delay: 0.06 },
            rotate: { type: 'spring', stiffness: 180, damping: 18 },
            y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
      </motion.div>

      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className="pizza-tag"
            key={`tag-${current.id}`}
            initial={{ scale: 0.85, rotate: -3, opacity: 0 }}
            animate={{ scale: 1, rotate: -1.5, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          >
            Wood-Fired &bull; {formatPrice(current.price)}
          </motion.span>

          <AnimatePresence mode="wait">
            <motion.h1
              key={current.name}
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              {current.name} Pizza
            </motion.h1>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p
              key={current.tagline}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {current.tagline}
            </motion.p>
          </AnimatePresence>

          <div className="hero-cta-group">
            <motion.button
              type="button"
              className={`order-btn ${justAdded ? 'added' : ''}`}
              onClick={handleOrder}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {justAdded ? 'Added to Bag!' : `Order ${current.shortName}`}
            </motion.button>
            <motion.button
              type="button"
              className="menu-btn"
              onClick={scrollToMenu}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Full Menu
            </motion.button>
          </div>
        </motion.div>

        {/* Selector chips with smooth spring active indicator */}
        <div className="pizza-nav-chips" role="group" aria-label="Select pizza">
          {PIZZAS.map((p, i) => (
            <motion.button
              key={p.id}
              type="button"
              className={`chip ${i === activeIndex ? 'active' : ''}`}
              aria-pressed={i === activeIndex}
              onClick={() => selectPizza(i)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.94 }}
            >
              {p.shortName}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Zoomed-in Half-Circle Pizza Stage anchored at bottom edge */}
      <motion.div
        className="pizza-half-stage"
        style={{ y: pizzaRise }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <motion.button
          type="button"
          className="arrow left"
          onClick={() => move('left')}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Previous Pizza"
        >
          &#8592;
        </motion.button>

        <div className="pizza-ring">
          <motion.div
            className="center-pizza-wrapper"
            animate={{ rotate: rotation }}
            transition={{ type: 'spring', stiffness: 120, damping: 18, mass: 0.9 }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={current.img}
                src={current.img}
                alt={`${current.name} Pizza`}
                className="main-pizza-img"
                initial={{
                  scale: current.visualScale * 0.92,
                  x: current.offsetX,
                  y: current.offsetY,
                  opacity: 0.72,
                }}
                animate={{
                  scale: current.visualScale * 1.05,
                  x: current.offsetX,
                  y: current.offsetY,
                  opacity: 1,
                }}
                exit={{
                  scale: current.visualScale * 0.92,
                  x: current.offsetX,
                  y: current.offsetY,
                  opacity: 0.72,
                }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
          </motion.div>
        </div>

        <motion.button
          type="button"
          className="arrow right"
          onClick={() => move('right')}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Next Pizza"
        >
          &#8594;
        </motion.button>
      </motion.div>
    </section>
  )
}

export default Hero
