"use client"

import { useEffect, useState, type ReactNode } from "react"
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring } from "framer-motion"
import { usePathname } from "next/navigation"
import { motionTokens } from "@/lib/motion"
import SmoothScroll from "@/components/providers/smooth-scroll"

interface SiteMotionShellProps {
  children: ReactNode
}

export function SiteMotionShell({ children }: SiteMotionShellProps) {
  const pathname = usePathname()
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.22,
  })
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)
  const ambientX = useSpring(cursorX, {
    stiffness: 175,
    damping: 24,
    mass: 0.32,
  })
  const ambientY = useSpring(cursorY, {
    stiffness: 175,
    damping: 24,
    mass: 0.32,
  })
  const glowX = useSpring(cursorX, {
    stiffness: 320,
    damping: 28,
    mass: 0.16,
  })
  const glowY = useSpring(cursorY, {
    stiffness: 320,
    damping: 28,
    mass: 0.16,
  })
  const [isFinePointer, setIsFinePointer] = useState(false)

  const ambientBackground = useMotionTemplate`
    radial-gradient(560px circle at ${ambientX}px ${ambientY}px, rgba(198, 161, 91, 0.11), transparent 58%)
  `
  const cursorGlow = useMotionTemplate`
    radial-gradient(180px circle at ${glowX}px ${glowY}px, rgba(198, 161, 91, 0.16), rgba(198, 161, 91, 0.06) 42%, transparent 72%)
  `

  useEffect(() => {
    if (typeof window === "undefined") {
      return
    }

    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)")
    const updatePointer = () => {
      setIsFinePointer(mediaQuery.matches)

      if (mediaQuery.matches) {
        cursorX.set(window.innerWidth * 0.5)
        cursorY.set(window.innerHeight * 0.25)
      }
    }

    updatePointer()
    mediaQuery.addEventListener("change", updatePointer)

    return () => mediaQuery.removeEventListener("change", updatePointer)
  }, [cursorX, cursorY])

  useEffect(() => {
    if (!isFinePointer || shouldReduceMotion) {
      return
    }

    const handlePointerMove = (event: PointerEvent) => {
      cursorX.set(event.clientX)
      cursorY.set(event.clientY)
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true })

    return () => window.removeEventListener("pointermove", handlePointerMove)
  }, [cursorX, cursorY, isFinePointer, shouldReduceMotion])

  const transitionEnabled = !shouldReduceMotion

  return (
    <SmoothScroll>
      <div className="relative min-h-screen">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-20 hidden md:block"
          style={{
            background: ambientBackground,
            opacity: isFinePointer && !shouldReduceMotion ? 1 : 0,
          }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 hidden md:block"
          style={{
            background: cursorGlow,
            opacity: isFinePointer && !shouldReduceMotion ? 1 : 0,
          }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-px origin-left bg-gradient-to-r from-gold-light via-gold to-gold-dark shadow-[0_0_18px_rgba(198,161,91,0.35)]"
          style={{ scaleX: progressScale }}
        />

        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={pathname}
            className="min-h-screen page-route-shell"
            initial={
              transitionEnabled
                ? { opacity: 0, y: 18, filter: "blur(8px)" }
                : false
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={
              transitionEnabled
                ? { opacity: 0, y: -10, filter: "blur(6px)" }
                : undefined
            }
            transition={{
              duration: motionTokens.durations.route,
              ease: motionTokens.easings.editorial,
            }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </SmoothScroll>
  )
}
