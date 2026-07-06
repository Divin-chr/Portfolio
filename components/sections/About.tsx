'use client'

import { Reveal } from '@/components/off/Reveal'

export function About() {
  return (
    <section className="section" style={{ position: 'relative', zIndex: 1 }}>
      <div className="grid12">
        <p className="overline" style={{ gridColumn: '1 / 4' }}>
          About
        </p>
        <div style={{ gridColumn: '4 / 13' }}>
          <Reveal as="h2" by="lines" className="h2">
            I don't just see stack traces I here stories. I am an aspiring prompt wizard, 
            though I haven't yet built a perfect MCP server yet, I already feel the shape 
            of it in my mind. 
          </Reveal>
          <div style={{ maxWidth: '52ch', marginTop: '2.5rem' }}>
            <Reveal as="p" by="lines" className="lead" delay={0.1}>
              Currently focused on WebGL, scroll choreography, and design systems
              that hold up in production. Open to select collaborations.
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
