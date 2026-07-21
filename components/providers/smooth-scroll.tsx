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
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 0.9,
      easing: (value) => 1 - Math.pow(1 - value, 3),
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
