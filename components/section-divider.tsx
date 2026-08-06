"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionDividerProps {
  className?: string
  variant?: "line" | "ornament" | "dots"
}

export function SectionDivider({ className, variant = "ornament" }: SectionDividerProps) {
  if (variant === "ornament") {
    return (
      <div className={cn("relative flex items-center justify-center gap-6 py-14 overflow-hidden", className)}>
        <motion.div
          className="h-px flex-1 max-w-[160px] sm:max-w-[240px] bg-gradient-to-r from-transparent via-[#a37b3e]/40 to-[#a37b3e]/70 origin-right"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="relative flex items-center justify-center">
          <motion.div
            className="w-3 h-3 rotate-45 border border-[#a37b3e] bg-[#a37b3e]/15 shadow-[0_0_16px_rgba(163,123,62,0.4)]"
            initial={{ scale: 0, rotate: 0 }}
            whileInView={{ scale: 1, rotate: 45 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
          />
          <motion.div
            className="absolute w-1.5 h-1.5 rotate-45 bg-[#a37b3e]"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
          />
        </div>
        <motion.div
          className="h-px flex-1 max-w-[160px] sm:max-w-[240px] bg-gradient-to-l from-transparent via-[#a37b3e]/40 to-[#a37b3e]/70 origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    )
  }

  if (variant === "dots") {
    return (
      <div className={cn("flex items-center justify-center gap-3 py-10", className)}>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-[#a37b3e]/50 shadow-[0_0_8px_rgba(163,123,62,0.25)]"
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
    <div className={cn("py-12 px-6 overflow-hidden", className)}>
      <motion.div
        className="h-px bg-gradient-to-r from-transparent via-[#a37b3e]/40 to-transparent origin-center"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  )
}
