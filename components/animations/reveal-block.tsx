"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { motionTokens } from "@/lib/motion"
import { cn } from "@/lib/utils"

type RevealTag = "div" | "section" | "article" | "span" | "li" | "ul" | "p"
type RevealDirection = "up" | "down" | "left" | "right" | "scale"

interface RevealBlockProps {
  children?: ReactNode
  className?: string
  as?: RevealTag
  direction?: RevealDirection
  delay?: number
  duration?: number
  amount?: number
  once?: boolean
  distance?: number
  blur?: number
  margin?: string
}

// Map each HTML tag to its corresponding Framer Motion component
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const motionElements: Record<RevealTag, any> = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  span: motion.span,
  li: motion.li,
  ul: motion.ul,
  p: motion.p,
}

export function RevealBlock({
  children,
  className,
  as = "div",
  direction = "up",
  delay = 0,
  duration = motionTokens.durations.slow,
  amount = 0.2,
  once = true,
  distance = motionTokens.distance.medium,
  blur = motionTokens.blur.base,
  margin = "0px 0px -10% 0px",
}: RevealBlockProps) {
  const shouldReduceMotion = useReducedMotion()
  const MotionTag = motionElements[as]

  const hiddenState = {
    up: { opacity: 0, y: distance, x: 0, scale: 1 },
    down: { opacity: 0, y: -distance, x: 0, scale: 1 },
    left: { opacity: 0, x: -distance, y: 0, scale: 1 },
    right: { opacity: 0, x: distance, y: 0, scale: 1 },
    scale: { opacity: 0, y: distance * 0.5, x: 0, scale: 0.985 },
  }[direction]

  if (shouldReduceMotion) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={cn("will-change-transform", className)}
      initial={{
        ...hiddenState,
        filter: `blur(${blur}px)`,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      viewport={{ once, amount, margin }}
      transition={{
        duration,
        delay,
        ease: motionTokens.easings.editorial,
      }}
    >
      {children}
    </MotionTag>
  )
}

