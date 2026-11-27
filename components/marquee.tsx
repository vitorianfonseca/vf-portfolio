"use client"

import { useRef } from "react"
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
  useReducedMotion,
} from "framer-motion"

const techStack = [
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Figma",
  "Git",
  "Framer Motion",
  "Prisma",
]

/** Keeps a value inside [min, max) — the trick that makes the loop seamless. */
function wrap(min: number, max: number, v: number) {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

export function Marquee() {
  const reduced = useReducedMotion()

  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)

  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  })

  // Scroll velocity becomes a speed multiplier. The clamp matters: without
  // it a flick of the wheel throws the text across the screen.
  const velocityFactor = useTransform(smoothVelocity, [-2000, 0, 2000], [-4, 0, 4], {
    clamp: true,
  })

  const directionRef = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduced) return

    // Baseline drift, so it still moves when the page is still.
    let moveBy = directionRef.current * -2.2 * (delta / 1000)

    // Scrolling down pushes it left, scrolling up drags it back right.
    const v = velocityFactor.get()
    if (v < 0) directionRef.current = -1
    else if (v > 0) directionRef.current = 1

    moveBy += moveBy * Math.abs(v)
    baseX.set(baseX.get() + moveBy)
  })

  // Two copies of the list sit side by side; wrapping over -50% to 0 means
  // the seam never shows.
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`)

  const items = [...techStack, ...techStack, ...techStack, ...techStack]

  return (
    <div
      className="py-8 border-y border-hairline bg-cream overflow-hidden"
      aria-label="Tech stack"
    >
      <motion.div
        className={`flex whitespace-nowrap ${reduced ? "" : "will-change-transform"}`}
        style={reduced ? undefined : { x }}
      >
        {items.map((tech, index) => (
          <div key={index} className="flex items-center mx-8" aria-hidden={index >= techStack.length}>
            <span className="font-mono text-sm text-ink-soft">{tech}</span>
            <span className="ml-8 text-rose/50">✦</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
