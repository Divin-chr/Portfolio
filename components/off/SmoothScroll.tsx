'use client'

/**
 * SmoothScroll — Lenis inertial scroll wired to GSAP's ticker + ScrollTrigger.
 *
 * Wrap your app/page root in this ONCE. It:
 *   - disables Lenis's own RAF and drives it from gsap.ticker (single loop)
 *   - updates ScrollTrigger on every Lenis scroll so triggers stay in sync
 *   - publishes scroll progress/velocity to the module store for the WebGL layer
 *
 * Next App Router: use this in a Client Component imported by layout.tsx,
 * or wrap the page's root element.
 */

import { ReactLenis, useLenis, type LenisRef } from 'lenis/react'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scroll } from './scroll-store'

gsap.registerPlugin(ScrollTrigger)

function ScrollBridge() {
  // Runs on every Lenis scroll event (Lenis provider is available here).
  useLenis((lenis) => {
    ScrollTrigger.update()
    scroll.progress = lenis.progress
    scroll.velocity = lenis.velocity
  })
  return null
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    function update(time: number) {
      // gsap.ticker time is in seconds; Lenis.raf expects ms
      lenisRef.current?.lenis?.raf(time * 1000)
    }
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    return () => gsap.ticker.remove(update)
  }, [])

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,        // gsap.ticker drives it instead
        duration: 1.1,         // scroll "weight" — higher = heavier glide
        smoothWheel: true,
        // easing tuned to feel expensive:
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      }}
    >
      <ScrollBridge />
      {children}
    </ReactLenis>
  )
}
