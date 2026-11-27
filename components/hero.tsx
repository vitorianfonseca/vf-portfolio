"use client"

import { useRef, useEffect } from "react"
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from "framer-motion"
import dynamic from "next/dynamic"
import { CodeToArt } from "./code-to-art"
import { RevealWords } from "./reveal"
import { useScrollTo } from "./smooth-scroll"

const FloatingGem = dynamic(() => import("./floating-gem").then((m) => m.FloatingGem), {
  ssr: false,
})

/** Cursor position as -1..1 on each axis, spring-damped. */
function usePointerParallax(strength = 1) {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const sx = useSpring(x, { stiffness: 60, damping: 20, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 60, damping: 20, mass: 0.6 })

  useEffect(() => {
    if (reduced) return
    if (!window.matchMedia("(pointer: fine)").matches) return

    const onMove = (e: PointerEvent) => {
      x.set((e.clientX / window.innerWidth - 0.5) * 2 * strength)
      y.set((e.clientY / window.innerHeight - 0.5) * 2 * strength)
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [x, y, strength, reduced])

  return { x: sx, y: sy }
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const scrollTo = useScrollTo()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  // The hero doesn't just scroll away — it sinks and dissolves, which
  // makes the section below feel like it's arriving over the top.
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const gemY = useTransform(scrollYProgress, [0, 1], [0, -90])
  // Deliberately no `scale` on the canvas wrapper: react-three-fiber sizes
  // the drawing buffer from getBoundingClientRect(), which reports the
  // *scaled* box. The canvas grows, gets remeasured larger, and runs away —
  // it reached 63000px wide before this was caught. The zoom lives inside
  // the scene instead, where it belongs.

  const pointer = usePointerParallax(1)

  // Each blob drifts at its own rate — parallax only reads as depth when
  // the layers disagree.
  const blobAX = useTransform(pointer.x, (v) => v * -34)
  const blobAY = useTransform(pointer.y, (v) => v * -26)
  const blobBX = useTransform(pointer.x, (v) => v * 22)
  const blobBY = useTransform(pointer.y, (v) => v * 18)
  const blobCX = useTransform(pointer.x, (v) => v * -14)
  const blobCY = useTransform(pointer.y, (v) => v * 12)

  return (
    <section
      ref={ref}
      className="relative min-h-[92vh] flex items-center px-6 md:px-12 pt-28 pb-16 overflow-hidden"
    >
      {/* Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <motion.div
          className="absolute w-48 h-48 md:w-72 md:h-72 rounded-full"
          style={{
            x: reduced ? 0 : blobAX,
            y: reduced ? 0 : blobAY,
            background: "radial-gradient(circle, rgba(251,113,133,0.14) 0%, transparent 70%)",
            top: "10%",
            right: "18%",
            filter: "blur(50px)",
          }}
        />
        <motion.div
          className="absolute w-40 h-40 md:w-56 md:h-56 rounded-full"
          style={{
            x: reduced ? 0 : blobBX,
            y: reduced ? 0 : blobBY,
            background: "radial-gradient(circle, rgba(196,181,253,0.16) 0%, transparent 70%)",
            top: "45%",
            left: "5%",
            filter: "blur(40px)",
          }}
        />
        <motion.div
          className="absolute w-36 h-36 md:w-52 md:h-52 rounded-full"
          style={{
            x: reduced ? 0 : blobCX,
            y: reduced ? 0 : blobCY,
            background: "radial-gradient(circle, rgba(248,200,220,0.14) 0%, transparent 70%)",
            bottom: "15%",
            right: "30%",
            filter: "blur(45px)",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12 items-center">

          {/* Left */}
          <motion.div style={{ y: contentY, opacity: contentOpacity }} className="space-y-8 min-w-0">
            <div>
              {/* pb-4 gives the underline its own room — it used to sit on
                  top of the line below it. */}
              <h1 className="font-serif italic text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-ink tracking-tight leading-[1.08] pb-4">
                <RevealWords text="Vitoria" delay={0.15} />{" "}
                <span className="relative inline-block">
                  <RevealWords text="Fonseca" delay={0.28} />
                  <motion.span
                    className="absolute -bottom-1 left-0 h-1 rounded-full"
                    style={{
                      background: "linear-gradient(90deg, rgba(251,113,133,0.7), rgba(196,181,253,0.5))",
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 0.9, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  />
                </span>
              </h1>

              <RevealWords
                as="p"
                text="building things that didn't exist before."
                delay={0.5}
                stagger={0.05}
                className="font-serif text-xl sm:text-2xl md:text-4xl lg:text-5xl italic text-ink-soft tracking-tight leading-[1.15] mt-1"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-lg font-sans text-base md:text-lg text-ink-soft leading-relaxed"
            >
              Self-taught Computer Engineering student at IPLeiria. I build products from
              scratch — from idea to deployment. Obsessive about the details.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-wrap items-center gap-6 pt-2"
            >
              <motion.a
                href="#work"
                className="group relative inline-flex items-center gap-2 font-mono text-sm text-ink pb-1"
                whileHover={{ x: 4 }}
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo("work")
                }}
              >
                <span className="relative z-10">View Work</span>
                <span className="inline-block transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 relative z-10">
                  ↗
                </span>
                <span className="absolute bottom-0 left-0 h-px w-full bg-ink origin-right scale-x-100 transition-transform duration-300 group-hover:scale-x-0" />
              </motion.a>

              <a
                href="#about"
                className="font-mono text-sm text-ink-soft hover:text-ink transition-colors"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo("about")
                }}
              >
                More about me
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.15 }}
            >
              <CodeToArt />
            </motion.div>
          </motion.div>

          {/* Right — 3D */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            style={{ y: gemY, height: 600 }}
            className="relative hidden lg:flex items-center justify-center min-w-0"
          >
            <FloatingGem scroll={scrollYProgress} />
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      {/* Two nested layers on purpose: the outer one is driven by scroll,
          the inner one by the intro timeline. Putting both on one element
          makes them fight over opacity. */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-ink-soft/60">
            Scroll
          </span>
          <motion.div
            animate={reduced ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12"
            style={{ background: "linear-gradient(to bottom, rgba(251,113,133,0.6), transparent)" }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
