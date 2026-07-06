'use client'

/**
 * HeroPortrait — mounts the 3D HeroScene (client-only), drives its scroll
 * progress, and fades the whole thing out as the hero scrolls away. Falls back
 * to a static portrait image on reduced-motion / no-WebGL so the face is still
 * the first thing seen.
 */

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { scroll } from './scroll-store'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const HeroScene = dynamic(() => import('./HeroScene').then((m) => m.HeroScene), {
  ssr: false,
})

function capable() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export function HeroPortrait() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => setOn(capable()), [])

  useGSAP(
    () => {
      if (!wrapRef.current) return
      const st = ScrollTrigger.create({
        trigger: wrapRef.current,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          scroll.hero = self.progress
          if (wrapRef.current) wrapRef.current.style.opacity = String(1 - self.progress)
        },
      })
      return () => st.kill()
    },
    { scope: wrapRef }
  )

  return (
    <div
      ref={wrapRef}
      style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    >
      {on ? (
        <HeroScene />
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src="/avatar.jpg"
          alt="Portrait of TELIMBERE DIVIN"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            height: '96vh',
            width: 'auto',
            maxWidth: 'none',
            objectFit: 'contain',
            // feather edges so the static fallback blends too (no hard rectangle)
            WebkitMaskImage:
              'radial-gradient(ellipse 62% 62% at 50% 45%, #000 55%, transparent 82%)',
            maskImage:
              'radial-gradient(ellipse 62% 62% at 50% 45%, #000 55%, transparent 82%)',
          }}
        />
      )}
    </div>
  )
}
