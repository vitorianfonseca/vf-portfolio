"use client"

import { motion, useScroll, useSpring, useTransform } from "framer-motion"

interface NavbarProps {
  activeSection: string
  onNavigate: (section: string) => void
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "work", label: "Work" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ]

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.2 })

  // The bar sits flush at first and lifts onto a surface once you move.
  const borderOpacity = useTransform(scrollYProgress, [0, 0.02], [0, 1])

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* Progressive blur: three stacked layers, each blurrier and shorter
          than the last. One flat backdrop-blur has a hard edge you can see;
          stacking them makes the transition disappear. */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute inset-x-0 top-0 h-full backdrop-blur-[2px]"
          style={{ maskImage: "linear-gradient(to bottom, #000 0%, #000 55%, transparent 100%)" }}
        />
        <div
          className="absolute inset-x-0 top-0 h-[75%] backdrop-blur-[6px]"
          style={{ maskImage: "linear-gradient(to bottom, #000 0%, #000 50%, transparent 100%)" }}
        />
        <div
          className="absolute inset-x-0 top-0 h-[50%] backdrop-blur-[14px]"
          style={{ maskImage: "linear-gradient(to bottom, #000 0%, #000 40%, transparent 100%)" }}
        />
        <div className="absolute inset-0 bg-cream/70" />
      </div>

      <div className="relative flex items-center justify-between px-6 md:px-12 py-4">
        <motion.button
          onClick={() => onNavigate("home")}
          className="font-mono text-sm text-ink tracking-tight hover:opacity-70 transition-opacity"
          whileHover={{ scale: 1.02 }}
          aria-label="Go to home"
        >
          vitória.fonseca
        </motion.button>

        <div className="flex items-center gap-4 sm:gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="relative font-mono text-[10px] sm:text-xs uppercase tracking-widest text-ink-soft hover:text-ink transition-colors"
              aria-label={`Navigate to ${item.label}`}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 right-0 h-px"
                  style={{ background: "linear-gradient(90deg, #FB7185, #FCE7EF)" }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}

          <div className="hidden sm:flex items-center gap-2 ml-2 sm:ml-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-mono text-xs text-ink-soft">Available</span>
          </div>
        </div>
      </div>

      {/* hairline + reading progress */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-hairline-strong"
        style={{ opacity: borderOpacity }}
      />
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left"
        style={{
          scaleX: progress,
          background: "linear-gradient(90deg, #FB7185, #C4B5FD)",
        }}
      />
    </motion.nav>
  )
}
