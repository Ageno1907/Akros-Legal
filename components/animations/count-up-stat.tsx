"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { animate, useInView, useMotionValue, useReducedMotion } from "framer-motion"
import { motionTokens } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { RevealBlock } from "@/components/animations/reveal-block"

interface CountUpStatProps {
  value: string
  label: string
  className?: string
  valueClassName?: string
  labelClassName?: string
  delay?: number
}

function parseStatValue(value: string) {
  const match = value.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/)

  if (!match) {
    return null
  }

  return {
    prefix: match[1],
    numeric: Number(match[2]),
    suffix: match[3],
    decimals: match[2].includes(".") ? match[2].split(".")[1]?.length ?? 0 : 0,
  }
}

function formatNumber(value: number, decimals: number) {
  if (decimals > 0) {
    return value.toFixed(decimals)
  }

  return Math.round(value).toString()
}

export function CountUpStat({
  value,
  label,
  className,
  valueClassName,
  labelClassName,
  delay = 0,
}: CountUpStatProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.7 })
  const shouldReduceMotion = useReducedMotion()
  const parsedValue = useMemo(() => parseStatValue(value), [value])
  const counter = useMotionValue(0)
  const [displayValue, setDisplayValue] = useState(value)

  useEffect(() => {
    if (!parsedValue) {
      setDisplayValue(value)
      return
    }

    if (shouldReduceMotion || !isInView) {
      setDisplayValue(value)
      return
    }

    const controls = animate(counter, parsedValue.numeric, {
      duration: motionTokens.durations.counter,
      delay,
      ease: motionTokens.easings.smooth,
      onUpdate: (latest) => {
        setDisplayValue(
          `${parsedValue.prefix}${formatNumber(latest, parsedValue.decimals)}${parsedValue.suffix}`,
        )
      },
    })

    return () => controls.stop()
  }, [counter, delay, isInView, parsedValue, shouldReduceMotion, value])

  return (
    <RevealBlock
      className={cn("cursor-default text-center sm:text-left", className)}
      delay={delay}
      distance={motionTokens.distance.small}
    >
      <div ref={ref}>
        <div className={cn("font-serif text-4xl font-bold text-gold", valueClassName)}>
          {displayValue}
        </div>
        <div
          className={cn(
            "mt-2 text-xs uppercase tracking-[0.22em] text-muted-foreground",
            labelClassName,
          )}
        >
          {label}
        </div>
      </div>
    </RevealBlock>
  )
}

