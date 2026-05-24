'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'

export default function SmoothScroll({ children }) {
  useEffect(() => {
    // Initialize Lenis with optimized mobile and desktop settings
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: true,       // Force Lenis to keep track of real touch/gesture events
      touchMultiplier: 1.5,   // Keeps touch gesture movement highly responsive
    })

    // Mount the active instance globally so Navbar can execute window.lenis.scrollTo()
    window.lenis = lenis

    // Setup the RequestAnimationFrame (RAF) render loop running at high hardware framerates
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Complete cleanup stage on component unmount
    return () => {
      window.lenis = null
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}