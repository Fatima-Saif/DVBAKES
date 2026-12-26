import React from 'react'
import { motion } from 'framer-motion'
import './About.css'

const PILLARS = [
  {
    num: '01',
    title: '72-Hour Cold Dough',
    body: 'Mixed in small batches with unbleached flour, filtered water, sea salt, and wild starter. Cold-fermented three days so the crust blisters crisp and stays light.',
  },
  {
    num: '02',
    title: '800°F Stone Deck',
    body: 'Every pie hits screaming-hot brick for around 90 seconds. Leopard-spotted edges, puffed cornicione, zero soggy center.',
  },
  {
    num: '03',
    title: 'Whole Ingredients',
    body: 'Crushed plum tomatoes seasoned with just salt. Real pulled mozzarella, fresh herbs torn right before service, and nothing out of a plastic jug.',
  },
]

const SPECS = [
  { val: '72h', label: 'Dough Proof' },
  { val: '800°F', label: 'Deck Temp' },
  { val: '90s', label: 'Bake Time' },
  { val: '07', label: 'House Pies' },
]

const About = () => {
  return (
    <section id="story" className="story-section" aria-labelledby="story-heading">
      <div className="story-inner">
        <motion.div
          className="story-lead"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-eyebrow">How We Bake</p>
          <h2 id="story-heading" className="section-title">
            <span className="line-mask">
              <motion.span
                style={{ display: 'inline-block' }}
                initial={{ y: '105%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              >
                NO TRICKS. JUST
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span
                className="title-red"
                style={{ display: 'inline-block' }}
                initial={{ y: '105%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                GOOD DOUGH.
              </motion.span>
            </span>
          </h2>
          <p className="story-intro">
            DvBakes started with one deck oven, seven recipes we actually eat ourselves, and a short menu that moves fast when the heat is right.
          </p>
        </motion.div>

        <div className="pillars-list">
          {PILLARS.map((item, idx) => (
            <motion.div
              className="pillar-row"
              key={item.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="pillar-num">{item.num}</span>
              <div className="pillar-content">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="specs-strip">
          {SPECS.map((spec, idx) => (
            <motion.div
              className="spec-item"
              key={spec.label}
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: idx * 0.06 }}
            >
              <span className="spec-val">{spec.val}</span>
              <span className="spec-label">{spec.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
