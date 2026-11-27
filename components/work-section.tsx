"use client"

import Image from "next/image"
import { useRef, useState, useEffect } from "react"
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  useMotionValue,
  type MotionValue,
} from "framer-motion"
import { Github, ArrowUpRight } from "lucide-react"
import { projects, statusLabel, type Project } from "@/lib/projects"

/* Viewport heights of scroll per project. Higher = slower, more deliberate. */
const SCROLL_PER_PROJECT = 85

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState<boolean | undefined>(undefined)

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)")
    const update = () => setIsDesktop(mql.matches)
    update()
    mql.addEventListener("change", update)
    return () => mql.removeEventListener("change", update)
  }, [])

  return isDesktop
}

/* ── section header ─────────────────────────────── */
function SectionHeader() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-12">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="font-mono text-xs text-ink-soft uppercase tracking-widest"
      >
        Selected Work
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ delay: 0.06 }}
        className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-ink mt-3"
      >
        Things I&apos;ve built
      </motion.h2>

      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="h-1 rounded-full mt-4"
        style={{ background: "linear-gradient(90deg, rgba(251,113,133,0.6), rgba(252,231,239,0.4))" }}
      />
    </div>
  )
}

/* ── the screenshot, in a frame that reacts to the cursor ── */
function ProjectShot({
  project,
  index,
  progress,
  count,
}: {
  project: Project
  index: number
  progress: MotionValue<number>
  count: number
}) {
  const step = 1 / count
  const start = index * step
  const end = start + step

  // Crossfade bands. Each project holds the middle of its band and
  // hands over at the edges, so two shots are never both solid.
  const opacity = useTransform(
    progress,
    [start - step * 0.28, start + step * 0.16, end - step * 0.16, end + step * 0.1],
    [0, 1, 1, 0],
  )
  const y = useTransform(
    progress,
    [start - step * 0.28, start + step * 0.16, end - step * 0.16, end + step * 0.1],
    [48, 0, 0, -48],
  )
  const scale = useTransform(
    progress,
    [start - step * 0.28, start + step * 0.16, end - step * 0.16, end + step * 0.1],
    [0.94, 1, 1, 0.97],
  )
  // Slow drift of the image inside its frame while the project is on screen.
  const innerY = useTransform(progress, [start, end], ["-2%", "2%"])

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
      <div className="relative w-full" style={{ perspective: 1400 }}>
        {/* accent glow */}
        <div
          aria-hidden
          className="absolute -inset-10 rounded-[2rem] blur-3xl opacity-40"
          style={{ background: `radial-gradient(60% 60% at 50% 45%, ${project.accent}33, transparent 70%)` }}
        />

        <div
          className="relative rounded-xl overflow-hidden border border-hairline-strong bg-cream"
          style={{
            boxShadow: "0 30px 80px -20px rgba(45,42,38,0.28), 0 8px 24px -12px rgba(45,42,38,0.18)",
          }}
        >
          {/* browser chrome — sells it as a real product */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-hairline bg-cream-warm">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FB7185" }} />
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#F5B8C8" }} />
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#C4BEB8" }} />
            <span className="ml-3 font-mono text-[10px] text-ink-soft truncate">
              {project.href?.replace(/^https?:\/\//, "") ?? project.title.toLowerCase()}
            </span>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden">
            <motion.div style={{ y: innerY }} className="absolute inset-[-3%]">
              <Image
                src={project.image}
                alt={`${project.title} — screenshot`}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover object-top"
                priority={index === 0}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ── the copy beside it ─────────────────────────── */
function ProjectCopy({
  project,
  index,
  progress,
  count,
}: {
  project: Project
  index: number
  progress: MotionValue<number>
  count: number
}) {
  const step = 1 / count
  const start = index * step
  const end = start + step

  const opacity = useTransform(
    progress,
    [start - step * 0.25, start + step * 0.14, end - step * 0.14, end + step * 0.08],
    [0, 1, 1, 0],
  )
  const y = useTransform(
    progress,
    [start - step * 0.25, start + step * 0.14, end - step * 0.14, end + step * 0.08],
    [32, 0, 0, -32],
  )

  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0 flex flex-col justify-center">
      <div className="flex items-center gap-3">
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: project.status === "live" ? project.accent : "#C4BEB8" }}
        />
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
          {statusLabel[project.status]}
        </span>
        <span className="font-mono text-[10px] text-ink-soft/50">{project.year}</span>
      </div>

      <p className="font-mono text-xs uppercase tracking-widest mt-6" style={{ color: project.accentInk }}>
        {project.kicker}
      </p>

      <h3 className="font-serif text-4xl xl:text-5xl font-bold text-ink mt-2 leading-tight">
        {project.title}
      </h3>

      <p className="font-sans text-base text-ink-soft leading-relaxed mt-5 max-w-md">
        {project.description}
      </p>

      {/* The part most portfolios leave out. */}
      <div className="mt-6 pl-4 border-l-2 max-w-md" style={{ borderColor: `${project.accent}66` }}>
        <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft/70">
          The hard part
        </p>
        <p className="font-sans text-sm text-ink/80 leading-relaxed mt-2">{project.challenge}</p>
      </div>

      <div className="flex flex-wrap gap-2 mt-7">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-hairline-strong text-ink-soft"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-6 mt-8 pointer-events-auto">
        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-sm text-ink"
          >
            <span className="border-b border-ink/30 group-hover:border-ink transition-colors pb-0.5">
              View live
            </span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-mono text-sm text-ink-soft hover:text-ink transition-colors"
        >
          <Github className="w-4 h-4" />
          Source
        </a>
      </div>
    </motion.div>
  )
}

/* ── pinned experience (desktop, motion allowed) ─── */
function PinnedWork() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })

  // Without the spring the whole thing feels like a slideshow with no weight.
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.35 })
  const count = projects.length
  const railScale = useTransform(progress, [0, 1], [0, 1])

  const [active, setActive] = useState(0)
  useEffect(() => {
    return progress.on("change", (v) => {
      const i = Math.min(count - 1, Math.max(0, Math.floor(v * count)))
      setActive(i)
    })
  }, [progress, count])

  return (
    <div ref={sectionRef} className="relative" style={{ height: `${count * SCROLL_PER_PROJECT}vh` }}>
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-[auto_1fr_1.15fr] gap-10 xl:gap-16 items-center">

            {/* index rail */}
            <div className="relative flex flex-col gap-4 pr-2">
              <div className="absolute left-[3px] top-0 bottom-0 w-px bg-hairline-strong" />
              <motion.div
                className="absolute left-[2px] top-0 w-[3px] rounded-full origin-top"
                style={{
                  height: "100%",
                  scaleY: railScale,
                  background: "linear-gradient(180deg, #FB7185, #C4B5FD)",
                }}
              />
              {projects.map((p, i) => (
                <div key={p.id} className="relative pl-6">
                  <span
                    className={`font-mono text-xs tabular-nums transition-all duration-300 ${
                      i === active ? "text-ink" : "text-ink-soft/40"
                    }`}
                  >
                    {p.id}
                  </span>
                </div>
              ))}
            </div>

            {/* copy */}
            <div className="relative h-[560px] pointer-events-none">
              {projects.map((p, i) => (
                <ProjectCopy key={p.id} project={p} index={i} progress={progress} count={count} />
              ))}
            </div>

            {/* shot */}
            <div className="relative h-[560px]">
              {projects.map((p, i) => (
                <ProjectShot key={p.id} project={p} index={i} progress={progress} count={count} />
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

/* ── plain list (mobile, or reduced motion) ─────── */
function WorkList() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 pb-24 space-y-16">
      {projects.map((project) => (
        <article key={project.id} className="group">
          <div className="relative rounded-xl overflow-hidden border border-hairline-strong bg-cream shadow-lg">
            <div className="relative aspect-[16/10]">
              <Image
                src={project.image}
                alt={`${project.title} — screenshot`}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 mt-6">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: project.status === "live" ? project.accent : "#C4BEB8" }}
            />
            <span className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
              {statusLabel[project.status]}
            </span>
            <span className="font-mono text-[10px] text-ink-soft/50">{project.year}</span>
          </div>

          <p className="font-mono text-xs uppercase tracking-widest mt-3" style={{ color: project.accentInk }}>
            {project.kicker}
          </p>
          <h3 className="font-serif text-3xl font-bold text-ink mt-1">{project.title}</h3>
          <p className="font-sans text-base text-ink-soft leading-relaxed mt-3">{project.description}</p>

          <div className="mt-5 pl-4 border-l-2" style={{ borderColor: `${project.accent}66` }}>
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft/70">The hard part</p>
            <p className="font-sans text-sm text-ink/80 leading-relaxed mt-1.5">{project.challenge}</p>
          </div>

          <div className="flex flex-wrap gap-2 mt-5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-hairline-strong text-ink-soft"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-6 mt-6">
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-sm text-ink border-b border-ink/30 pb-0.5"
              >
                View live <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm text-ink-soft"
            >
              <Github className="w-4 h-4" /> Source
            </a>
          </div>
        </article>
      ))}
    </div>
  )
}

export function WorkSection() {
  const reduced = useReducedMotion()
  const isDesktop = useIsDesktop()

  return (
    <div className="relative bg-cream">
      <SectionHeader />
      {/* undefined on first paint — render the safe version until we know */}
      {isDesktop && !reduced ? <PinnedWork /> : <WorkList />}
    </div>
  )
}
