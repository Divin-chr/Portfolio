/**
 * scroll-store — plain module singleton for sharing scroll state with the
 * WebGL layer.
 *
 * WHY NOT CONTEXT: React Three Fiber's <Canvas> mounts a separate reconciler
 * root, so React Context providers (Lenis, theme, etc.) rendered OUTSIDE the
 * Canvas do NOT reach components inside it. A module singleton crosses that
 * boundary trivially: write it from SmoothScroll (outside the canvas), read it
 * in useFrame (inside the canvas).
 *
 * For richer shared state, swap this for a zustand store — same idea, same
 * cross-root behavior.
 */

export const scroll = {
  /** 0..1 overall page scroll progress (from Lenis) */
  progress: 0,
  /** current scroll velocity (from Lenis) — useful to drive particles/speed FX */
  velocity: 0,
  /** 0..1 progress through the hero section (set by HeroPortrait's ScrollTrigger) */
  hero: 0,
}
