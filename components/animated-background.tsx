"use client"

import { useReducedMotion } from "framer-motion"

/**
 * Drifting gradient mesh.
 *
 * This used to be a 2D canvas redrawing six radial gradients across the
 * full viewport every frame — a permanent main-thread cost for something
 * that never changes shape. These are plain divs animated with transform
 * only, so the compositor owns them and the main thread does nothing.
 */

const blobs = [
  { color: "251,113,133", size: 52, top: "4%",  left: "2%",  anim: "drift-a", dur: "26s", delay: "0s" },
  { color: "252,231,239", size: 48, top: "8%",  left: "68%", anim: "drift-b", dur: "32s", delay: "-6s" },
  { color: "196,181,253", size: 46, top: "42%", left: "38%", anim: "drift-c", dur: "38s", delay: "-12s" },
  { color: "251,191,163", size: 44, top: "70%", left: "6%",  anim: "drift-b", dur: "30s", delay: "-3s" },
  { color: "251,113,133", size: 42, top: "62%", left: "72%", anim: "drift-a", dur: "34s", delay: "-18s" },
  { color: "252,231,239", size: 40, top: "24%", left: "22%", anim: "drift-c", dur: "28s", delay: "-9s" },
]

export function AnimatedBackground() {
  const reduced = useReducedMotion()

  return (
    <>
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        style={{ zIndex: 0, background: "#FAF8F4" }}
        aria-hidden
      >
        {blobs.map((b, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${b.size}vmax`,
              height: `${b.size}vmax`,
              top: b.top,
              left: b.left,
              background: `radial-gradient(circle, rgba(${b.color},0.10) 0%, rgba(${b.color},0.04) 40%, rgba(${b.color},0) 70%)`,
              filter: "blur(40px)",
              willChange: reduced ? undefined : "transform",
              animation: reduced ? undefined : `${b.anim} ${b.dur} ease-in-out ${b.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Grain. Kept from the original — it's what stops the gradients
          from looking like a stock CSS background. */}
      <svg className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1, opacity: 0.14 }} aria-hidden>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </>
  )
}
