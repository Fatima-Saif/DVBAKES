import React, { useEffect, useState } from 'react'
import { formatPrice } from '../data/pizzas'
import './BagDrawer.css'

const BagDrawer = ({ open, items, onClose, onUpdateQty, onClear, onNotify }) => {
  const [placed, setPlaced] = useState(false)

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  const handleCheckout = () => {
    setPlaced(true)
    if (onNotify) onNotify('Order sent to the 800°F deck!')
    setTimeout(() => {
      onClear()
      setPlaced(false)
      onClose()
    }, 2000)
  }

  return (
    <>
      <div
        className={`bag-backdrop ${open ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`bag-drawer ${open ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Order bag"
        aria-hidden={!open}
      >
        <div className="bag-header">
          <h2>Your Bag</h2>
          <button
            type="button"
            className="bag-close"
            onClick={onClose}
            aria-label="Close bag"
            tabIndex={open ? 0 : -1}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="bag-body" data-lenis-prevent>
          {placed ? (
            <div className="bag-empty">
              <p className="bag-empty-title">Order received.</p>
              <p>We are firing up the deck now.</p>
            </div>
          ) : items.length === 0 ? (
            <div className="bag-empty">
              <p className="bag-empty-title">Your bag is empty.</p>
              <p>Pick a pie from the slider or menu to get started.</p>
            </div>
          ) : (
            <ul className="bag-list">
              {items.map((item) => (
                <li className="bag-item" key={item.id}>
                  <img src={item.img} alt={item.name} className="bag-item-img" />
                  <div className="bag-item-info">
                    <h3>{item.name}</h3>
                    <span className="bag-item-price">{formatPrice(item.price)}</span>
                    <div className="bag-qty">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Remove one ${item.name}`}
                        tabIndex={open ? 0 : -1}
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Add one ${item.name}`}
                        tabIndex={open ? 0 : -1}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !placed && (
          <div className="bag-footer">
            <div className="bag-total-row">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <button
              type="button"
              className="bag-checkout-btn"
              onClick={handleCheckout}
              tabIndex={open ? 0 : -1}
            >
              Place Order &middot; {formatPrice(subtotal)}
            </button>
          </div>
        )}
      </aside>
    </>
  )
}

export default BagDrawer
