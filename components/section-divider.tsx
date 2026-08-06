"use client"

import { motion, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionDividerProps {
  className?: string
  variant?: "line" | "ornament" | "dots"
}

export function SectionDivider({ className, variant = "ornament" }: SectionDividerProps) {
  const shouldReduceMotion = useReducedMotion()

  if (variant === "ornament") {
    return (
      <div className={cn("relative flex items-center justify-center gap-6 py-12 overflow-hidden", className)}>
        <motion.div
          className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-[#a37b3e]/40 origin-right"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.div
          className="w-2.5 h-2.5 rotate-45 border border-[#a37b3e] bg-[#a37b3e]/10 shadow-[0_0_12px_rgba(163,123,62,0.3)]"
          initial={{ scale: 0, rotate: 0 }}
          whileInView={{ scale: 1, rotate: 45 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
        />
        <motion.div
          className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-[#a37b3e]/40 origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    )
  }

  if (variant === "dots") {
    return (
      <div className={cn("flex items-center justify-center gap-2.5 py-10", className)}>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-[#a37b3e]/40"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.4, delay: i * 0.1, ease: "easeOut" }}
          />
        ))}
      </div>
    )
  }

  return (
    <div className={cn("py-10 px-6", className)}>
      <motion.div
        className="h-px bg-gradient-to-r from-transparent via-[#a37b3e]/30 to-transparent origin-center"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  )
}
