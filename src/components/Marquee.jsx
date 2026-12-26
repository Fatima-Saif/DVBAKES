import React from 'react'
import './Marquee.css'

const ITEMS = [
  '72-HOUR SOURDOUGH',
  '800°F STONE DECK',
  'SAN MARZANO TOMATOES',
  'FRESH OUT THE OVEN',
  'NO SHORTCUTS',
  'SLICE HARD',
]

const Marquee = () => {
  const repeated = [...ITEMS, ...ITEMS]

  return (
    <div className="marquee-bar" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((text, i) => (
          <span className="marquee-item" key={i}>
            {text}
            <span className="marquee-sep">/</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default Marquee
