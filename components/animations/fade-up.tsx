"use client"

import type { ReactNode } from "react"
import { RevealBlock } from "@/components/animations/reveal-block"

interface FadeUpProps {
  children: ReactNode
  delay?: number
  duration?: number
  className?: string
}

export default function FadeUp({
  children,
  delay = 0,
  duration = 0.8,
  className,
}: FadeUpProps) {
  return (
    <RevealBlock className={className} delay={delay} duration={duration} distance={32}>
      {children}
    </RevealBlock>
  )
}
