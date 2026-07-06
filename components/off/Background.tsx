'use client'

/**
 * Background — mounts the WebGL Scene only when the device can handle it.
 * Skips 3D on reduced-motion or when WebGL is unavailable; the page stays
 * fully usable either way. dynamic(ssr:false) keeps three.js out of SSR.
 */

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const Scene = dynamic(() => import('./Scene'), { ssr: false })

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

export function Background() {
  const [on, setOn] = useState(false)
  useEffect(() => setOn(capable()), [])
  if (!on) return null
  return <Scene />
}
