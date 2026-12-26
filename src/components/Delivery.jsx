import React, { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionValueEvent } from 'framer-motion'
import './Delivery.css'

const StepIcon = ({ type }) => {
  switch (type) {
    case 'order':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path d="m9 14 2 2 4-4" />
        </svg>
      )
    case 'dough':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4.5" strokeDasharray="3 3" />
        </svg>
      )
    case 'bake':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2c.5 4.5 5 6.5 5 11a5 5 0 1 1-10 0c0-2.5 1.2-4.6 2.5-6-.2 2 .8 3 2.5 3.5-1-2.5-.5-5.5 0-8.5z" />
        </svg>
      )
    case 'box':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m7.5 4.27 9 5.15" />
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9.5" />
          <path d="M9 21v-6h6v6" />
        </svg>
      )
  }
}

const DELIVERY_STEPS = [
  { id: 'order', label: 'STEP 01', time: '00–05 MIN', icon: 'order', title: 'Order Confirmed', note: 'Your pie lands straight on the kitchen ticket screen the second you order.', cardCls: 'card-1', tilt: -3, tint: '#FFFFFF', labelRot: -7 },
  { id: 'dough', label: 'STEP 02', time: '05–10 MIN', icon: 'dough', title: 'Hand-Stretched', note: '72-hr cold-fermented dough stretched, sauced, and topped fresh to order.', cardCls: 'card-2', tilt: 4, tint: '#FAF5EE', labelRot: 6 },
  { id: 'bake', label: 'STEP 03', time: '10–15 MIN', icon: 'bake', title: '800°F Stone Fire', note: 'Blasted 90 seconds on hot brick until puffed, blistered, and bubbling.', cardCls: 'card-3', tilt: -4, tint: '#FFFFFF', labelRot: -6 },
  { id: 'box', label: 'STEP 04', time: '15–20 MIN', icon: 'box', title: 'Sealed Hot Box', note: 'Sliced fast and locked inside a steam-vented box so the crust stays crisp.', cardCls: 'card-4', tilt: 3, tint: '#FAF5EE', labelRot: 7 },
  { id: 'door', label: 'STEP 05', time: '20–25 MIN', icon: 'door', title: 'At Your Door', note: 'Out for drop and straight to your table — hot, melted, zero cold slices.', cardCls: 'card-5', tilt: -3, tint: '#FFFFFF', labelRot: -6 },
]

// Clean smooth S-curve inside viewBox="0 0 1440 2000"
const VB_W = 1440
const VB_H = 2000
const S_CURVE =
  'M 960 40 C 1220 220, 1260 440, 960 620 C 620 820, 260 920, 360 1160 C 460 1390, 1080 1380, 1140 1620 C 1190 1810, 880 1900, 620 1950'

const Delivery = () => {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const pathRef = useRef(null)

  const planeX = useMotionValue('66%')
  const planeY = useMotionValue('2%')
  const planeAngle = useMotionValue(150)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 15%'],
  })
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.35,
  })
  const waveScaleY = useTransform(progress, [0, 0.35, 1], [1.24, 1, 1.12])

  // Mathematically lock plane position + exact heading tangent onto the SVG path
  const syncPlaneToPath = (t) => {
    const pathEl = pathRef.current
    const canvasEl = canvasRef.current
    if (!pathEl || !canvasEl) return

    const totalLen = pathEl.getTotalLength()
    const clamped = Math.max(0.01, Math.min(0.99, t))
    const len = clamped * totalLen
    const delta = 8

    const pt = pathEl.getPointAtLength(len)
    const pBefore = pathEl.getPointAtLength(Math.max(0, len - delta))
    const pAfter = pathEl.getPointAtLength(Math.min(totalLen, len + delta))

    const rect = canvasEl.getBoundingClientRect()
    const scaleX = rect.width / VB_W
    const scaleY = rect.height / VB_H
    const dx = (pAfter.x - pBefore.x) * scaleX
    const dy = (pAfter.y - pBefore.y) * scaleY

    const deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90

    planeX.set(`${(pt.x / VB_W) * 100}%`)
    planeY.set(`${(pt.y / VB_H) * 100}%`)
    planeAngle.set(deg)
  }

  useMotionValueEvent(progress, 'change', (latest) => {
    syncPlaneToPath(latest)
  })

  useEffect(() => {
    syncPlaneToPath(progress.get())
    const onResize = () => syncPlaneToPath(progress.get())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section
      id="delivery"
      ref={sectionRef}
      className="crav-travel"
      aria-labelledby="travel-heading"
    >
      {/* Top wavy cream transition */}
      <motion.div className="travel-wave-top" style={{ scaleY: waveScaleY }} aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M0,0 L1440,0 L1440,68 C1260,128 1060,18 880,62 C700,106 540,12 360,72 C190,124 80,44 0,76 Z"
            fill="#faf5ee"
          />
        </svg>
      </motion.div>

      <div className="crav-travel-canvas" ref={canvasRef}>
        {/* Dashed S-curve flight path */}
        <svg
          className="travel-s-curve"
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            ref={pathRef}
            d={S_CURVE}
            fill="none"
            stroke="#e09a00"
            strokeWidth="12"
            strokeDasharray="34 34"
            strokeLinecap="round"
            opacity="0.52"
          />
          <motion.path
            d={S_CURVE}
            fill="none"
            stroke="#f51d17"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.45"
            style={{ pathLength: progress }}
          />
        </svg>

        {/* Left-aligned editorial heading matching Crav Burgers */}
        <motion.div
          className="travel-copy-block"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="takeaway-sticker">
            <span>FAST HOME DELIVERY</span>
          </div>

          <h2 id="travel-heading" className="travel-giant-heading">
            <span className="line-mask">
              <motion.span
                style={{ display: 'inline-block' }}
                initial={{ y: '105%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                HOT PIZZA TO
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span
                style={{ display: 'inline-block' }}
                initial={{ y: '105%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.5, delay: 0.09, ease: [0.22, 1, 0.36, 1] }}
              >
                YOUR DOORSTEP
              </motion.span>
            </span>
          </h2>

          <p className="travel-body-copy">
            Freshly baked sourdough pizzas, sealed in vented hot boxes and rushed straight to your home — crisp crust, melted cheese, in 25 minutes.
          </p>
        </motion.div>

        {/* Sleek top-down red & white delivery airplane LOCKED dead-center on S-curve */}
        <motion.div
          className="delivery-plane-locked"
          aria-hidden="true"
          style={{
            left: planeX,
            top: planeY,
            rotate: planeAngle,
          }}
        >
          <svg viewBox="0 0 160 160" className="locked-plane-svg">
            <g opacity="0.16" transform="translate(5 8)" fill="#151210">
              <ellipse cx="80" cy="80" rx="11" ry="62" />
              <path d="M12 88 L148 88 L138 68 L80 62 L22 68 Z" />
              <path d="M52 134 L108 134 L100 120 L60 120 Z" />
            </g>
            <g fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round">
              <ellipse cx="80" cy="78" rx="11" ry="62" />
              <path d="M14 86 L146 86 L138 68 L80 58 L22 68 Z" />
              <path d="M52 130 L108 130 L100 118 L60 118 Z" />
              <rect x="44" y="56" width="13" height="28" rx="6" />
              <rect x="103" y="56" width="13" height="28" rx="6" />
            </g>
            <path d="M14 86 L146 86 L136 68 L80 56 L24 68 Z" fill="#F51D17" stroke="#151210" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M26 77 L134 77" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
            <rect x="44" y="55" width="13" height="30" rx="6" fill="#FFFFFF" stroke="#151210" strokeWidth="3" />
            <line x1="39" y1="52" x2="62" y2="52" stroke="#151210" strokeWidth="4" strokeLinecap="round" />
            <rect x="103" y="55" width="13" height="30" rx="6" fill="#FFFFFF" stroke="#151210" strokeWidth="3" />
            <line x1="98" y1="52" x2="121" y2="52" stroke="#151210" strokeWidth="4" strokeLinecap="round" />
            <path d="M52 130 L108 130 L100 117 L60 117 Z" fill="#F51D17" stroke="#151210" strokeWidth="3" strokeLinejoin="round" />
            <path d="M80 14 C89 14, 93 34, 92 64 L90 124 C89 135, 85 142, 80 142 C75 142, 71 135, 70 124 L68 64 C67 34, 71 14, 80 14 Z" fill="#FFFFFF" stroke="#151210" strokeWidth="3.5" />
            <path d="M72 42 C75 34, 85 34, 88 42 L86 52 C82 48, 78 48, 74 52 Z" fill="#151210" />
            <line x1="80" y1="60" x2="80" y2="112" stroke="#F51D17" strokeWidth="4" strokeLinecap="round" />
            <line x1="80" y1="117" x2="80" y2="140" stroke="#F51D17" strokeWidth="5" strokeLinecap="round" />
            <circle cx="80" cy="15" r="3.5" fill="#F51D17" />
          </svg>
        </motion.div>

        {/* 5-minute interval step cards (no photos — crisp timeline steps) */}
        <div className="travel-cards-layer">
          {DELIVERY_STEPS.map((step, idx) => (
            <motion.article
              key={step.id}
              className={`city-polaroid ${step.cardCls}`}
              initial={{ opacity: 0, y: 36, rotate: step.tilt * 1.8 }}
              whileInView={{ opacity: 1, y: 0, rotate: step.tilt }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.07, rotate: 0, zIndex: 25 }}
            >
              <span
                className="city-sticker-tag"
                style={{ transform: `rotate(${step.labelRot}deg)` }}
              >
                {step.label}
              </span>

              <div className="step-time-card" style={{ backgroundColor: step.tint }}>
                <div className="step-time-top">
                  <span className="step-icon-badge" aria-hidden="true">
                    <StepIcon type={step.icon} />
                  </span>
                  <span className="step-min-stamp">{step.time}</span>
                </div>
                <h3 className="step-card-title">{step.title}</h3>
                <p className="step-card-note">{step.note}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Bottom wavy divider transitioning to white Visit section */}
      <div className="travel-wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M0,120 L1440,120 L1440,42 C1260,104 1080,6 890,56 C700,106 520,16 330,68 C160,114 70,40 0,68 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  )
}

export default Delivery
