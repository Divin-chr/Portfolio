'use client'

/**
 * Reveal — the signature masked split-text entrance.
 *
 * Text is split into lines/words/chars, each clipped behind a mask, and rises
 * into view with a stagger when scrolled to. Not a fade — a rise from behind an
 * edge. This is the OFF+BRAND headline move.
 *
 *   <Reveal as="h1" by="lines" className="display">Big statement here</Reveal>
 *   <Reveal as="p" by="words" className="lead">Supporting copy.</Reveal>
 */

import { createElement, useRef, type ElementType, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

type RevealProps = {
  children: ReactNode
  as?: ElementType
  by?: 'lines' | 'words' | 'chars'
  /** delay before this reveal's stagger starts */
  delay?: number
  className?: string
}

export function Reveal({
  children,
  as: Tag = 'div',
  by = 'lines',
  delay = 0,
  className,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return

      // respect reduced motion: show text, skip transforms
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = new SplitText(el, {
          type: by,
          mask: by, // GSAP 3.13+: wraps each part in an overflow-hidden mask
          linesClass: 'reveal-line',
        })
        gsap.set(el, { opacity: 1 }) // el starts at opacity:0 in CSS to avoid FOUC
        gsap.from(split[by], {
          yPercent: 110,
          duration: 1,
          ease: 'expo.out',
          stagger: by === 'chars' ? 0.02 : 0.08,
          delay,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        })
        return () => split.revert()
      })
      // reduced motion: reveal immediately (el is opacity:0 in inline style)
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(el, { opacity: 1 })
      })
      return () => mm.revert()
    },
    { scope: ref, dependencies: [by] }
  )

  // createElement (not JSX) so a polymorphic Tag doesn't trip TS children inference
  return createElement(
    Tag,
    { ref: ref as any, className, style: { opacity: 0 } },
    children
  )
}
