"use client"

import { useEffect } from "react"
import { useReducedMotion } from "framer-motion"
import Lenis from "lenis"

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode
}) {
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) {
      return
    }

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.25,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    if (typeof window !== "undefined") {
      ;(window as unknown as { __lenis?: Lenis }).__lenis = lenis
    }

    return () => {
      if (typeof window !== "undefined") {
        delete (window as unknown as { __lenis?: Lenis }).__lenis
      }
      lenis.destroy()
    }
  }, [shouldReduceMotion])

  return <>{children}</>
}
