'use client'

/**
 * Scene — the WebGL depth layer: one fixed full-viewport canvas behind the DOM.
 *
 * - Reads scroll from the module store (context does NOT bridge into <Canvas>).
 * - Scroll-links a 3D object's rotation/position; adds pointer parallax + idle.
 * - Environment lighting + metallic material for the premium reflective look.
 * - Add particles driven by scroll.velocity for cheap motion.
 *
 * Next: load with ssr:false to avoid hydration issues, and only mount when the
 * device can handle it (skip on reduced-motion / no WebGL — render a poster).
 *
 *   const Scene = dynamic(() => import('./Scene'), { ssr: false })
 *   {capable && <Scene />}
 *
 * Replace the placeholder mesh with a real model via useGLTF('/model.glb').
 */

import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'
import { scroll } from './scroll-store'

const ACCENT = '#ff4d1c' // keep in sync with --accent

function Model() {
  const ref = useRef<THREE.Mesh>(null!)

  useFrame((state, dt) => {
    const m = ref.current
    // idle life
    m.rotation.y += dt * 0.15
    // scroll-linked motion
    m.rotation.x = scroll.progress * Math.PI * 0.5
    m.position.y = -scroll.progress * 1.5
    // subtle pointer parallax
    m.rotation.z = THREE.MathUtils.lerp(m.rotation.z, state.pointer.x * 0.15, 0.05)
  })

  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={ref}>
        {/* placeholder — swap for <primitive object={gltf.scene} /> */}
        <torusKnotGeometry args={[0.9, 0.28, 200, 32]} />
        <meshStandardMaterial
          color="#1a1a1e"
          metalness={0.9}
          roughness={0.15}
          emissive={ACCENT}
          emissiveIntensity={0.12}
        />
      </mesh>
    </Float>
  )
}

export default function Scene() {
  return (
    <Canvas
      className="webgl-canvas"
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      camera={{ position: [0, 0, 4], fov: 40 }}
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 3]} intensity={2} />
      <directionalLight position={[-6, -2, -4]} intensity={1} color={ACCENT} />
      <Model />
      <Environment preset="city" />
    </Canvas>
  )
}
