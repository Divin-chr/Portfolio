'use client'

/**
 * HeroScene — the face centerpiece with 3D orbiting around it.
 *
 *  - Portrait: /public/avatar.jpg on a rounded three.js plane, always facing
 *    the camera (stays readable), with subtle cursor parallax.
 *  - Particles: an accent-colored point field surrounding the face.
 *  - Shards: metallic octahedra floating in 3D, some passing in front of the
 *    face for real depth.
 *  - Scroll-linked (scroll.hero 0..1): the field rotates + expands and the
 *    whole scene drifts up as you scroll out of the hero (it "dissolves").
 */

import { Canvas, useFrame } from '@react-three/fiber'
import { Float, useTexture } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { scroll } from './scroll-store'

const ACCENT = '#ff4d1c'
const AVATAR = '/avatar.jpg'
const DEPTH = '/avatar-depth.jpg'

/* Depth-photo shader: relief from the depth map (vertex), cursor parallax by
   depth (fragment), and edges feathered to transparent so the portrait melts
   into the surrounding particles instead of reading as a rectangle. */
const vertexShader = /* glsl */ `
  uniform sampler2D uDepth;
  uniform float uRelief;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    float d = texture2D(uDepth, uv).r;
    vec3 p = position;
    p.z += (d - 0.5) * uRelief;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`
const fragmentShader = /* glsl */ `
  uniform sampler2D uColor;
  uniform sampler2D uDepth;
  uniform vec2 uMouse;
  uniform float uDepthStrength;
  uniform float uFeather;
  uniform float uCutout;
  varying vec2 vUv;
  void main() {
    float depth = texture2D(uDepth, vUv).r;
    // parallax: near pixels (high depth) shift more with the cursor
    vec2 uv = vUv + uMouse * uDepthStrength * (depth - 0.5);
    vec3 col = texture2D(uColor, uv).rgb;
    // radial feather: dissolve the rectangle into an oval that blends out
    float dist = length(vUv - 0.5);
    float edge = smoothstep(0.5, 0.5 - uFeather, dist);
    // depth cutout: if the depth map marks the background as far, drop it too
    float cut = smoothstep(0.02, 0.18, depth);
    gl_FragColor = vec4(col, edge * mix(1.0, cut, uCutout));
  }
`

function Particles() {
  const ref = useRef<THREE.Points>(null!)
  const matRef = useRef<THREE.PointsMaterial>(null!)
  const count = 1600

  const positions = useMemo(() => {
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 3.4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      a[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      a[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      a[i * 3 + 2] = r * Math.cos(phi) * 0.6
    }
    return a
  }, [])

  useFrame((_, dt) => {
    const h = scroll.hero
    ref.current.rotation.y += dt * 0.04
    ref.current.rotation.z += dt * 0.01
    ref.current.scale.setScalar(1 + h * 1.8)
    if (matRef.current) matRef.current.opacity = 0.85 * (1 - h * 0.7)
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={matRef}
        size={0.035}
        color={ACCENT}
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Shards() {
  const group = useRef<THREE.Group>(null!)
  const shards = useMemo(
    () =>
      new Array(7).fill(0).map((_, i) => {
        const theta = (i / 7) * Math.PI * 2
        const r = 2.2 + Math.random() * 1.4
        return {
          pos: [
            Math.cos(theta) * r,
            (Math.random() - 0.5) * 3,
            Math.sin(theta) * 1.6 + (Math.random() - 0.5),
          ] as [number, number, number],
          scale: 0.16 + Math.random() * 0.18,
          speed: 0.6 + Math.random(),
        }
      }),
    []
  )

  useFrame((_, dt) => {
    const h = scroll.hero
    group.current.rotation.y += dt * 0.06
    group.current.scale.setScalar(1 + h * 1.2)
  })

  return (
    <group ref={group}>
      {shards.map((s, i) => (
        <Float key={i} speed={s.speed} rotationIntensity={1.5} floatIntensity={1.5}>
          <mesh position={s.pos} scale={s.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#1a1a1e"
              metalness={0.9}
              roughness={0.2}
              emissive={ACCENT}
              emissiveIntensity={0.25}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function Rig({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null!)
  useFrame((state, dt) => {
    const targetY = state.pointer.x * 0.4 + scroll.hero * 0.8
    const targetX = -state.pointer.y * 0.2
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, targetY, 3, dt)
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, targetX, 3, dt)
  })
  return <group ref={ref}>{children}</group>
}

function Portrait() {
  const ref = useRef<THREE.Mesh>(null!)
  const [colorTex, depthTex] = useTexture([AVATAR, DEPTH])
  colorTex.colorSpace = THREE.SRGBColorSpace
  depthTex.colorSpace = THREE.NoColorSpace

  const uniforms = useMemo(
    () => ({
      uColor: { value: colorTex },
      uDepth: { value: depthTex },
      uMouse: { value: new THREE.Vector2() },
      uDepthStrength: { value: 0.06 }, // cursor parallax amount
      uRelief: { value: 0.45 },        // geometry depth (3D relief)
      uFeather: { value: 0.3 },        // edge dissolve
      uCutout: { value: 0.5 },         // how much the depth map removes background
    }),
    [colorTex, depthTex]
  )

  useFrame((state, dt) => {
    const m = ref.current
    if (!m) return
    const h = scroll.hero
    // ease cursor into the parallax + a small real tilt so the relief reads
    uniforms.uMouse.value.x = THREE.MathUtils.damp(uniforms.uMouse.value.x, state.pointer.x, 3, dt)
    uniforms.uMouse.value.y = THREE.MathUtils.damp(uniforms.uMouse.value.y, state.pointer.y, 3, dt)
    m.rotation.y = THREE.MathUtils.damp(m.rotation.y, state.pointer.x * 0.15, 3, dt)
    m.rotation.x = THREE.MathUtils.damp(m.rotation.x, -state.pointer.y * 0.12, 3, dt)
    m.position.x = THREE.MathUtils.damp(m.position.x, state.pointer.x * 0.12, 3, dt)
    m.position.y = h * 1.4
    // scale the 2.5-tall plane to fill the viewport height (keeps 4:5 aspect)
    const base = (state.viewport.height * 0.98) / 2.5
    const sc = base * (1 - h * 0.15)
    m.scale.set(sc, sc, 1)
  })

  return (
    <mesh ref={ref}>
      <planeGeometry args={[2, 2.5, 64, 80]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  )
}

export function HeroScene() {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      camera={{ position: [0, 0, 6], fov: 45 }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 4]} intensity={2} />
      <directionalLight position={[-5, -2, -3]} intensity={1.2} color={ACCENT} />
      <Rig>
        <Particles />
        <Shards />
      </Rig>
      <Suspense fallback={null}>
        <Portrait />
      </Suspense>
    </Canvas>
  )
}
