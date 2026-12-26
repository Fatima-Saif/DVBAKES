import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './Contact.css'

const Contact = ({ onNotify }) => {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    if (onNotify) onNotify('Table request received')
    e.target.reset()
    setTimeout(() => setSubmitted(false), 4500)
  }

  return (
    <section id="visit" className="visit-section" aria-labelledby="visit-heading">
      <div className="visit-inner">
        <motion.div
          className="visit-info"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-eyebrow">Visit or Book</p>
          <h2 id="visit-heading" className="section-title">
            <span className="line-mask">
              <motion.span
                style={{ display: 'inline-block' }}
                initial={{ y: '105%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              >
                GRAB A TABLE.
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span
                style={{ display: 'inline-block' }}
                initial={{ y: '105%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                COME HUNGRY.
              </motion.span>
            </span>
          </h2>

          <div className="visit-details">
            <div className="detail-row">
              <span className="detail-label">Shop</span>
              <p>44 Orchard Street, Lower East Side</p>
            </div>
            <div className="detail-row">
              <span className="detail-label">Hours</span>
              <p>Tue – Sun: 12:00 PM – 11:00 PM</p>
              <p className="detail-muted">Mon: Closed (dough prep)</p>
            </div>
            <div className="detail-row">
              <span className="detail-label">Contact</span>
              <p>+1 (212) 555-0194</p>
              <p>hello@dvbakes.com</p>
            </div>
          </div>
        </motion.div>

        <motion.form
          className="visit-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3>Table Request</h3>

          <div className="form-group">
            <label htmlFor="visit-name">Name</label>
            <input
              id="visit-name"
              name="name"
              type="text"
              required
              placeholder="Your name"
              autoComplete="name"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="visit-email">Email</label>
              <input
                id="visit-email"
                name="email"
                type="email"
                required
                placeholder="you@domain.com"
                autoComplete="email"
              />
            </div>
            <div className="form-group">
              <label htmlFor="visit-phone">Phone</label>
              <input
                id="visit-phone"
                name="phone"
                type="tel"
                required
                placeholder="+1 (212) 000-0000"
                autoComplete="tel"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="visit-notes">Date, Guests &amp; Notes</label>
            <textarea
              id="visit-notes"
              name="notes"
              rows="4"
              required
              placeholder="Friday 8pm, 4 guests..."
            />
          </div>

          <motion.button
            type="submit"
            className={`visit-submit-btn ${submitted ? 'sent' : ''}`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
          >
            {submitted ? 'Request sent — we will confirm shortly' : 'Send Request'}
          </motion.button>
        </motion.form>
      </div>
    </section>
  )
}

export default Contact
