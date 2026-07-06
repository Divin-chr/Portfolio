'use client'

/**
 * Hero — face-first. The 3D portrait (HeroPortrait) fills the viewport,
 * unobstructed. Only the thin frame remains: name top-left, socials top-right,
 * scroll cue bottom-left — none over the face.
 */

import { HeroPortrait } from './HeroPortrait'

export function Hero({ subject = 'SUBJECT NAME' }: { subject?: string }) {
  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100svh',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      {/* thin persistent UI frame */}
      <header
        style={{
          position: 'fixed',
          inset: '0 0 auto 0',
          display: 'flex',
          justifyContent: 'space-between',
          padding: 'var(--gutter)',
          mixBlendMode: 'difference',
          zIndex: 10,
        }}
      >
        <span className="overline">{subject}</span>
      </header>

      {/* 3D face centerpiece — fills the viewport, unobstructed */}
      <HeroPortrait />

      {/* scroll indicator */}
      <div
        className="overline"
        style={{
          position: 'absolute',
          bottom: 'var(--gutter)',
          left: 'var(--gutter)',
          zIndex: 3,
        }}
      >
        Scroll <span className="accent">↓</span>
      </div>
    </section>
  )
}
