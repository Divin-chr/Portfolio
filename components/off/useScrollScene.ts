'use client'

/**
 * useScrollScene — pin a section and scrub a GSAP timeline to its scroll.
 *
 * The cinematic core: the section holds in place while its contents move,
 * tied 1:1 to scroll position. Returns a ref to attach to the section element.
 *
 *   const sceneRef = useScrollScene((tl, gsap) => {
 *     tl.to('.panel', { xPercent: -100 })
 *       .from('.caption', { opacity: 0, y: 40 }, '<')
 *   }, { end: '+=200%' })
 *
 *   return <section ref={sceneRef}> ... </section>
 */

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

type SceneOptions = {
  /** how long the section stays pinned, in scroll distance (default 200% viewport) */
  end?: string
  /** scrub smoothing in seconds (default 1). Use false for snappier tie. */
  scrub?: number | boolean
  start?: string
  pin?: boolean
}

type Build = (tl: gsap.core.Timeline, g: typeof gsap) => void

export function useScrollScene(build: Build, opts: SceneOptions = {}) {
  const ref = useRef<HTMLElement>(null)
  const {
    end = '+=200%',
    scrub = 1,
    start = 'top top',
    pin = true,
  } = opts

  useGSAP(
    () => {
      if (!ref.current) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ref.current,
            start,
            end,
            pin,
            scrub,
            anticipatePin: 1,
          },
        })
        build(tl, gsap)
        return () => tl.kill()
      })
      return () => mm.revert()
    },
    { scope: ref }
  )

  return ref
}
