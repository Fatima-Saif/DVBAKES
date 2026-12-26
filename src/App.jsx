import React, { useState, useCallback, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import './App.css'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Menu from './components/Menu'
import About from './components/About'
import Delivery from './components/Delivery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BagDrawer from './components/BagDrawer'
import PizzaCursor from './components/PizzaCursor'
import Toast from './components/Toast'

function App() {
  const [bagItems, setBagItems] = useState([])
  const [bagOpen, setBagOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState('')
  const lenisRef = useRef(null)
  const toastTimerRef = useRef(null)

  const showToast = useCallback((msg) => {
    setToastMsg(msg)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2000)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    })

    lenisRef.current = lenis
    window.__lenis = lenis

    let rafId
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
      delete window.__lenis
    }
  }, [])

  useEffect(() => {
    if (!lenisRef.current) return
    if (bagOpen) lenisRef.current.stop()
    else lenisRef.current.start()
  }, [bagOpen])

  const addToBag = useCallback((pizza) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.id === pizza.id)
      if (existing) {
        return prev.map((i) => (i.id === pizza.id ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...prev, { id: pizza.id, name: pizza.name, price: pizza.price, img: pizza.img, qty: 1 }]
    })
    showToast(`${pizza.shortName} added to bag`)
  }, [showToast])

  const updateQty = useCallback((id, delta) => {
    setBagItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    )
  }, [])

  const clearBag = useCallback(() => setBagItems([]), [])

  const bagCount = bagItems.reduce((sum, item) => sum + item.qty, 0)

  return (
    <div className="app-container">
      <Preloader />
      <Navbar bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main className="main-content">
        <Hero onAddToBag={addToBag} />
        <Marquee />
        <Menu onAddToBag={addToBag} />
        <About />
        <Delivery />
        <Contact onNotify={showToast} />
      </main>

      <Footer />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={updateQty}
        onClear={clearBag}
        onNotify={showToast}
      />

      <Toast message={toastMsg} />
      <PizzaCursor />
    </div>
  )
}

export default App
