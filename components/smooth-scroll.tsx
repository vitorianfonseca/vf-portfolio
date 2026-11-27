"use client"

import { createContext, useContext, useEffect, useRef, useState } from "react"
import Lenis from "lenis"

/**
 * Um único Lenis para o site inteiro.
 *
 * Detalhe que importa: `autoRaf: false`. O Lenis traz o seu próprio
 * requestAnimationFrame, mas nós queremos um só loop partilhado com o
 * three.js. Com dois loops independentes o 3D fica meio frame atrás do
 * DOM e vê-se um tremor no parallax — subtil, mas dá para sentir.
 */

type LenisInstance = InstanceType<typeof Lenis>

const LenisContext = createContext<LenisInstance | null>(null)

export const useLenis = () => useContext(LenisContext)

/** Faz scroll até uma secção respeitando o Lenis (e quem pediu menos movimento). */
export function useScrollTo() {
  const lenis = useLenis()

  return (id: string) => {
    const el = document.getElementById(id)
    if (!el) return

    if (lenis) {
      lenis.scrollTo(el, { offset: -80, duration: 1.4 })
    } else {
      window.scrollTo({ top: el.offsetTop - 80, behavior: "auto" })
    }
  }
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<LenisInstance | null>(null)
  const rafRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    // Quem pede menos movimento não leva scroll com inércia.
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    const instance = new Lenis({
      duration: 1.1,
      // Exponencial suave: rápido a arrancar, macio a assentar.
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      // O toque no telemóvel já é nativo e bom. Mexer nele só piora.
      syncTouch: false,
      touchMultiplier: 1.6,
    })

    setLenis(instance)

    const raf = (time: number) => {
      instance.raf(time)
      rafRef.current = requestAnimationFrame(raf)
    }
    rafRef.current = requestAnimationFrame(raf)

    return () => {
      if (rafRef.current !== undefined) cancelAnimationFrame(rafRef.current)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}
