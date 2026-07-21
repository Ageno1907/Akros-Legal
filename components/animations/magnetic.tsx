"use client"

import { useEffect, useState, type ReactNode } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion"
import { motionTokens } from "@/lib/motion"
import { cn } from "@/lib/utils"

interface MagneticProps {
  children: ReactNode
  className?: string
  strength?: number
}

export function Magnetic({ children, className, strength = motionTokens.hover.magnetic }: MagneticProps) {
  const shouldReduceMotion = useReducedMotion()
  const [isFinePointer, setIsFinePointer] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 20, mass: 0.45 })
  const springY = useSpring(y, { stiffness: 220, damping: 20, mass: 0.45 })

  useEffect(() => {
    if (typeof window === "undefined") {
      return
    }

    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)")
    const updatePointer = () => setIsFinePointer(mediaQuery.matches)
    updatePointer()
    mediaQuery.addEventListener("change", updatePointer)

    return () => mediaQuery.removeEventListener("change", updatePointer)
  }, [])

  const enabled = isFinePointer && !shouldReduceMotion

  return (
    <motion.div
      className={cn("inline-flex", className)}
      style={enabled ? { x: springX, y: springY } : undefined}
      onPointerMove={(event) => {
        if (!enabled) {
          return
        }

        const target = event.currentTarget.getBoundingClientRect()
        const offsetX = (event.clientX - (target.left + target.width / 2)) / target.width
        const offsetY = (event.clientY - (target.top + target.height / 2)) / target.height

        x.set(offsetX * strength)
        y.set(offsetY * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

