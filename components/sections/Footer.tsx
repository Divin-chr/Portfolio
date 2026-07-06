'use client'

import { Reveal } from '@/components/off/Reveal'
import { SOCIALS, EMAIL } from '@/components/data'

export function Footer() {
  return (
    <footer
      className="section"
      style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '90svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <p className="overline" style={{ marginBottom: '2rem' }}>
          Get in touch
        </p>
        <Reveal as="h2" by="chars" className="display">
          Let’s build.
        </Reveal>
        <a
          href={`mailto:${EMAIL}`}
          className="lead accent"
          style={{ display: 'inline-block', marginTop: '2rem', textDecoration: 'none' }}
        >
          {EMAIL} →
        </a>

        {/* functional social links */}
        <nav
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'clamp(1rem, 3vw, 2.5rem)',
            marginTop: '3rem',
          }}
        >
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="lead"
              style={{ textDecoration: 'none' }}
            >
              {s.label} <span className="accent">↗</span>
            </a>
          ))}
        </nav>
      </div>

      <div
        className="overline"
        style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4rem' }}
      >
        <span>TELIMBERE DIVIN © 2026</span>
        <span>Built with OFF+</span>
      </div>
    </footer>
  )
}
