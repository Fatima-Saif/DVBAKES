import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Toast.css'

const Toast = ({ message }) => {
  return (
    <div className="crav-toast-wrap" aria-live="polite">
      <AnimatePresence>
        {message && (
          <motion.div
            className="crav-toast"
            role="status"
            initial={{ opacity: 0, y: 40, scale: 0.85, rotate: -3 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 24, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
          >
            <span className="toast-dot" aria-hidden="true" />
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Toast
