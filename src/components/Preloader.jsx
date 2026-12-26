import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Preloader.css'

const Preloader = () => {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (!show) return
    const timer = setTimeout(() => setShow(false), 1150)
    return () => clearTimeout(timer)
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="crav-preloader"
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            className="preloader-badge"
            initial={{ scale: 0.6, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
          >
            <motion.svg
              viewBox="0 0 64 64"
              className="preloader-slice"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 1.8, ease: 'linear', repeat: Infinity }}
            >
              <circle cx="32" cy="32" r="26" fill="#F4B942" stroke="#151210" strokeWidth="4" />
              <circle cx="32" cy="32" r="20" fill="none" stroke="#C97A2B" strokeWidth="4" strokeDasharray="16 10" />
              <circle cx="24" cy="24" r="4" fill="#F51D17" stroke="#151210" strokeWidth="1.5" />
              <circle cx="40" cy="28" r="4" fill="#F51D17" stroke="#151210" strokeWidth="1.5" />
              <circle cx="30" cy="40" r="3.6" fill="#F51D17" stroke="#151210" strokeWidth="1.5" />
            </motion.svg>

            <span className="preloader-word">DVBAKES</span>
          </motion.div>

          <motion.p
            className="preloader-status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.35 }}
          >
            Heating the 800°F stone deck...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Preloader
