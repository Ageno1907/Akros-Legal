"use client"

import { useRef, type ReactNode } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { motionTokens } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { RevealBlock } from "@/components/animations/reveal-block"

interface ParallaxMediaProps {
  children: ReactNode
  className?: string
  innerClassName?: string
  delay?: number
  travel?: number
  mask?: "none" | "editorial"
}

export function ParallaxMedia({
  children,
  className,
  innerClassName,
  delay = 0,
  travel = motionTokens.parallax.subtle,
  mask = "none",
}: ParallaxMediaProps) {
  const ref = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-travel, travel],
  )
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [1, 1, 1] : [1.06, 1, 0.98],
  )

  return (
    <RevealBlock
      className={cn(mask === "editorial" && "editorial-mask", className)}
      delay={delay}
    >
      <motion.div ref={ref} className={cn("will-change-transform", innerClassName)} style={{ y, scale }}>
        {children}
      </motion.div>
    </RevealBlock>
  )
}

