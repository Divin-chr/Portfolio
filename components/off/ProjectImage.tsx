'use client'

/**
 * ProjectImage — renders a picture as a three.js textured plane (drei <Image>),
 * covering its container. On hover it eases from desaturated → full color and
 * zooms slightly (a shader-driven "cover" crop, no layout shift).
 *
 * The image file itself lives in /public/projects/ — pass its root-relative
 * path as `url` (e.g. "/projects/helix.jpg"). See PICTURES.md.
 */

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Image } from '@react-three/drei'
import { Suspense, useRef, useState } from 'react'
import * as THREE from 'three'

function Plane({ url, hovered }: { url: string; hovered: boolean }) {
  const { viewport } = useThree()
  const ref = useRef<any>(null)

  useFrame((_, dt) => {
    const mat = ref.current?.material
    if (!mat) return
    // drei ImageMaterial exposes `zoom` and `grayscale` uniforms
    mat.zoom = THREE.MathUtils.damp(mat.zoom, hovered ? 1.12 : 1, 5, dt)
    mat.grayscale = THREE.MathUtils.damp(mat.grayscale, hovered ? 0 : 0.55, 5, dt)
  })

  // fill the canvas; drei <Image> covers (crops) rather than stretches
  return <Image ref={ref} url={url} scale={[viewport.width, viewport.height] as any} />
}

export function ProjectImage({ url }: { url: string }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true }}
        camera={{ position: [0, 0, 5], fov: 45 }}
        frameloop="always"
      >
        <Suspense fallback={null}>
          <Plane url={url} hovered={hovered} />
        </Suspense>
      </Canvas>
    </div>
  )
}
