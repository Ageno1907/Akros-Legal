"use client"

import type { ReactNode } from "react"
import { RevealBlock } from "@/components/animations/reveal-block"

interface ScrollAnimationProps {
  children: ReactNode
  className?: string
  direction?: "up" | "left" | "right" | "scale"
  delay?: number
  threshold?: number
}

export function ScrollAnimation({
  children,
  className,
  direction = "up",
  delay = 0,
  threshold = 0.1,
}: ScrollAnimationProps) {
  return (
    <RevealBlock
      className={className}
      direction={direction}
      delay={delay / 1000}
      amount={threshold}
    >
      {children}
    </RevealBlock>
  )
}
