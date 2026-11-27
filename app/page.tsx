"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Marquee } from "@/components/marquee"
import { WorkSection } from "@/components/work-section"
import { AboutSection } from "@/components/about-section"
import { StackSection } from "@/components/stack-section"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import { useScrollTo } from "@/components/smooth-scroll"
import { MagneticCursor } from "@/components/magnetic-cursor"

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("home")
  const scrollTo = useScrollTo()

  useEffect(() => {
    const sections = ["home", "work", "about", "stack", "contact"]

    // rAF-throttled: the scroll event fires far more often than we can paint,
    // and with Lenis driving it that difference gets a lot wider.
    let ticking = false

    const read = () => {
      ticking = false
      const probe = window.scrollY + window.innerHeight * 0.35

      for (const section of sections) {
        const element = document.getElementById(section)
        if (!element) continue
        const top = element.offsetTop
        if (probe >= top && probe < top + element.offsetHeight) {
          setActiveSection(section === "stack" ? "about" : section)
          break
        }
      }
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(read)
    }

    read()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <main className="relative min-h-screen bg-cream">
      <AnimatedBackground />
      <MagneticCursor />
      <Navbar activeSection={activeSection} onNavigate={scrollTo} />
      <div className="relative z-10">
        <section id="home">
          <Hero />
        </section>
        <Marquee />
        <section id="work">
          <WorkSection />
        </section>
        <section id="about">
          <AboutSection />
        </section>
        <section id="stack">
          <StackSection />
        </section>
        <section id="contact">
          <Footer />
        </section>
      </div>
    </main>
  )
}
