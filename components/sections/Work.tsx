'use client'

/**
 * Work — pinned horizontal-scroll gallery. Each panel is a functional link to
 * its GitHub repo, with a three.js image plane (ProjectImage) behind the text.
 * Content comes from components/data.ts.
 */

import { useScrollScene } from '@/components/off/useScrollScene'
import { ProjectImage } from '@/components/off/ProjectImage'
import { PROJECTS } from '@/components/data'

export function Work() {
  const ref = useScrollScene(
    (tl) => {
      tl.to('.work-track', {
        xPercent: -100 * (PROJECTS.length - 1) * 0.62,
        ease: 'none',
      })
    },
    { end: '+=300%' }
  )

  return (
    <section
      ref={ref as any}
      style={{ position: 'relative', height: '100svh', overflow: 'hidden', zIndex: 1 }}
    >
      <div style={{ position: 'absolute', top: 'var(--gutter)', left: 'var(--gutter)', zIndex: 2 }}>
        <span className="overline">Selected Work / 2025—2026</span>
      </div>

      <div
        className="work-track"
        style={{
          display: 'flex',
          gap: 'clamp(1.5rem, 4vw, 4rem)',
          alignItems: 'center',
          height: '100%',
          paddingInline: 'var(--gutter)',
          width: 'max-content',
        }}
      >
        {PROJECTS.map((p) => (
          <a
            key={p.no}
            href={p.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${p.title} — open on GitHub`}
            style={{
              position: 'relative',
              width: 'min(72vw, 640px)',
              aspectRatio: '4 / 3',
              border: '1px solid var(--line)',
              overflow: 'hidden',
              textDecoration: 'none',
              color: 'var(--text)',
              display: 'block',
            }}
          >
            {/* three.js picture layer */}
            <ProjectImage url={p.image} />

            {/* readability scrim + content, above the canvas */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 1,
                padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background:
                  'linear-gradient(to top, rgba(10,10,11,0.85) 0%, rgba(10,10,11,0.15) 45%, rgba(10,10,11,0.05) 100%)',
                pointerEvents: 'none',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="overline accent">{p.no}</span>
                <span className="overline">{p.year}</span>
              </div>
              <div>
                <h3 className="h2">{p.title}</h3>
                <p className="lead" style={{ marginTop: '0.5rem' }}>
                  {p.tag} <span className="accent">· GitHub ↗</span>
                </p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
