"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion"

/**
 * A cursor that lags slightly behind the real one and swells over
 * anything clickable.
 *
 * Only mounts for fine pointers — on a touch screen there is no cursor
 * to follow, and on a trackpad-less tablet this would just be a dot
 * stuck in a corner.
 */
export function MagneticCursor() {
  const reduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  // Two different springs: the ring trails, the dot is nearly exact.
  const ringX = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 })
  const dotX = useSpring(x, { stiffness: 900, damping: 40 })
  const dotY = useSpring(y, { stiffness: 900, damping: 40 })

  useEffect(() => {
    if (reduced) return
    const fine = window.matchMedia("(pointer: fine)")
    const update = () => setEnabled(fine.matches)
    update()
    fine.addEventListener("change", update)
    return () => fine.removeEventListener("change", update)
  }, [reduced])

  useEffect(() => {
    if (!enabled) return

    const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, [data-cursor]'

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)

      const el = e.target as Element | null
      setHovering(Boolean(el?.closest?.(INTERACTIVE)))
    }

    const onLeave = () => setVisible(false)

    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerleave", onLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden>
      <motion.div
        className="absolute rounded-full border"
        style={{
          x: ringX,
          y: ringY,
          width: 32,
          height: 32,
          marginLeft: -16,
          marginTop: -16,
          borderColor: "rgba(251,113,133,0.55)",
        }}
        animate={{
          scale: hovering ? 1.7 : 1,
          opacity: visible ? (hovering ? 0.9 : 0.5) : 0,
          backgroundColor: hovering ? "rgba(251,113,133,0.10)" : "rgba(251,113,133,0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          x: dotX,
          y: dotY,
          width: 5,
          height: 5,
          marginLeft: -2.5,
          marginTop: -2.5,
          background: "#FB7185",
        }}
        animate={{ opacity: visible && !hovering ? 0.9 : 0 }}
        transition={{ duration: 0.18 }}
      />
    </div>
  )
}
