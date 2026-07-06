'use client'

/**
 * Stack — an infinite marquee of the technologies from data.ts. Two rows drift
 * in opposite directions (second row in outline type). Respects reduced motion.
 */

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Reveal } from '@/components/off/Reveal'
import { STACK } from '@/components/data'

gsap.registerPlugin(useGSAP)

function Marquee({ reverse = false, outline = false }: { reverse?: boolean; outline?: boolean }) {
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const from = reverse ? -50 : 0
        const to = reverse ? 0 : -50
        const tween = gsap.fromTo(
          track.current,
          { xPercent: from },
          { xPercent: to, duration: 28, ease: 'none', repeat: -1 }
        )
        return () => tween.kill()
      })
      return () => mm.revert()
    },
    { scope: track }
  )

  // duplicated so the loop is seamless
  const items = [...STACK, ...STACK]

  return (
    <div style={{ overflow: 'hidden', width: '100%' }}>
      <div
        ref={track}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(1.5rem, 4vw, 3.5rem)',
          width: 'max-content',
          willChange: 'transform',
        }}
      >
        {items.map((t, i) => (
          <span
            key={i}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'clamp(0.75rem, 2vw, 1.5rem)',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: 'clamp(2rem, 6vw, 5rem)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              whiteSpace: 'nowrap',
              color: outline ? 'transparent' : 'var(--text)',
              WebkitTextStroke: outline ? '1px var(--muted)' : 'none',
            }}
          >
            {/* original brand logo (bundled in /public/stack) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={t.icon}
              alt=""
              aria-hidden
              style={{
                height: '0.82em',
                width: 'auto',
                // keep logos full-color even on the outline row
                WebkitTextStroke: 'none',
                flexShrink: 0,
              }}
            />
            {t.name}
            <span
              className="accent"
              aria-hidden
              style={{ WebkitTextStroke: 'none', color: 'var(--accent)', marginLeft: 'clamp(1rem, 2.5vw, 2rem)' }}
            >
              ✳
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function Stack() {
  return (
    <section
      className="section"
      style={{ position: 'relative', zIndex: 1, overflow: 'hidden' }}
    >
      <div className="grid12" style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)' }}>
        <p className="overline" style={{ gridColumn: '1 / 4' }}>
          Stack
        </p>
        <div style={{ gridColumn: '4 / 13' }}>
          <Reveal as="h2" by="lines" className="h2">
            STACK.
          </Reveal>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(0.5rem, 1.5vw, 1.25rem)' }}>
        <Marquee />
        <Marquee reverse outline />
      </div>
    </section>
  )
}
