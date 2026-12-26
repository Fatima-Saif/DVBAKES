import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { PIZZAS, MENU_CATEGORIES, formatPrice } from '../data/pizzas'
import './Menu.css'

const Menu = ({ onAddToBag }) => {
  const [activeFilter, setActiveFilter] = useState('All')
  const [addedId, setAddedId] = useState(null)

  const filtered =
    activeFilter === 'All'
      ? PIZZAS
      : PIZZAS.filter((item) => item.category === activeFilter)

  const handleAdd = (pizza) => {
    onAddToBag(pizza)
    setAddedId(pizza.id)
    setTimeout(() => {
      setAddedId((cur) => (cur === pizza.id ? null : cur))
    }, 1000)
  }

  return (
    <section id="menu" className="menu-section" aria-labelledby="menu-heading">
      <div className="menu-inner">
        <motion.div
          className="menu-top"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="section-eyebrow">The Menu</p>
            <h2 id="menu-heading" className="section-title">
              <span className="line-mask">
                <motion.span
                  style={{ display: 'inline-block' }}
                  initial={{ y: '105%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  SEVEN PIES. DONE RIGHT.
                </motion.span>
              </span>
            </h2>
          </div>

          <div className="filter-tabs" role="group" aria-label="Filter menu by category">
            {MENU_CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  className={`filter-tab ${isActive ? 'active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(cat)}
                >
                  {isActive && (
                    <motion.span
                      className="filter-active-bg"
                      layoutId="menuFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    />
                  )}
                  <span className="filter-label">{cat}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        <div className="menu-grid">
          {filtered.map((item, idx) => (
            <motion.article
              key={item.id}
              className="menu-card"
              layout
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25), ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="menu-img-box" style={{ backgroundColor: item.stageTint }}>
                <span className="menu-card-tag">{item.tag}</span>
                <div className="menu-card-img-wrap">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="menu-card-img"
                    style={{
                      transform: `translate(${item.offsetX}, ${item.offsetY}) scale(${(item.visualScale * 0.94).toFixed(3)})`,
                    }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div className="menu-card-body">
                <div className="menu-card-head">
                  <h3>{item.name}</h3>
                  <span className="menu-price">{formatPrice(item.price)}</span>
                </div>
                <p className="menu-desc">{item.ingredients}</p>
                <div className="menu-card-foot">
                  <span className="menu-size">12&Prime; Pie</span>
                  <motion.button
                    type="button"
                    className={`menu-add-btn ${addedId === item.id ? 'added' : ''}`}
                    whileTap={{ scale: 0.93 }}
                    onClick={() => handleAdd(item)}
                  >
                    {addedId === item.id ? 'Added!' : '+ Add to Bag'}
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu
