"use client"

import {
  Children,
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react"
import { motion, useReducedMotion } from "framer-motion"
import { motionTokens } from "@/lib/motion"
import { cn } from "@/lib/utils"

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div"

interface RevealHeadingProps {
  children: ReactNode
  className?: string
  as?: HeadingTag
  delay?: number
  amount?: number
  once?: boolean
}

const motionTags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  p: motion.p,
  span: motion.span,
  div: motion.div,
} satisfies Record<HeadingTag, typeof motion.h1>

const wordVariants = {
  hidden: {
    opacity: 0,
    y: "0.7em",
    filter: `blur(${motionTokens.blur.base}px)`,
  },
  visible: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: {
      duration: motionTokens.durations.base,
      ease: motionTokens.easings.editorial,
    },
  },
}

function renderAnimatedNode(node: ReactNode, keyPrefix: string): ReactNode {
  if (typeof node === "string" || typeof node === "number") {
    const text = String(node)
    return text.split(/(\s+)/).map((segment, index) => {
      if (!segment) {
        return null
      }

      if (/^\s+$/.test(segment)) {
        return (
          <span key={`${keyPrefix}-space-${index}`} className="whitespace-pre">
            {segment}
          </span>
        )
      }

      return (
        <motion.span
          key={`${keyPrefix}-word-${index}`}
          variants={wordVariants}
          className="inline-block will-change-transform"
        >
          {segment}
        </motion.span>
      )
    })
  }

  if (Array.isArray(node)) {
    return node.map((child, index) => renderAnimatedNode(child, `${keyPrefix}-${index}`))
  }

  if (!isValidElement(node)) {
    return node
  }

  const element = node as ReactElement<{ children?: ReactNode }>

  if (element.type === "br") {
    return cloneElement(element, { key: keyPrefix })
  }

  return cloneElement(element, {
    key: keyPrefix,
    children: Children.toArray(element.props.children).map((child, index) =>
      renderAnimatedNode(child, `${keyPrefix}-child-${index}`),
    ),
  })
}

export function RevealHeading({
  children,
  className,
  as = "h2",
  delay = 0,
  amount = 0.45,
  once = true,
}: RevealHeadingProps) {
  const shouldReduceMotion = useReducedMotion()
  const MotionTag = motionTags[as]

  if (shouldReduceMotion) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={cn("overflow-hidden", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin: "0px 0px -10% 0px" }}
      variants={{
        hidden: { opacity: 1 },
        visible: {
          opacity: 1,
          transition: {
            delayChildren: delay,
            staggerChildren: 0.035,
          },
        },
      }}
    >
      {Children.toArray(children).map((child, index) =>
        renderAnimatedNode(child, `heading-${index}`),
      )}
    </MotionTag>
  )
}

