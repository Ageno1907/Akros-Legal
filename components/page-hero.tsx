"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { RevealBlock } from "@/components/animations/reveal-block"
import { RevealHeading } from "@/components/animations/reveal-heading"

interface PageHeroProps {
  title: string
  subtitle?: string
  backgroundImage?: string
}

export function PageHero({ title, subtitle, backgroundImage }: PageHeroProps) {
  const heroRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ["0%", "0%"] : ["0%", "18%"],
  )

  return (
    <section
      ref={heroRef}
      className="section-shell relative flex min-h-[360px] items-center justify-center overflow-hidden pt-24 sm:min-h-[420px]"
    >
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 -z-30">
        {backgroundImage ? (
          <Image src={backgroundImage} alt="" fill className="object-cover" priority />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-ivory via-secondary to-stone/30" />
        )}
      </motion.div>

      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-background/70 via-background/82 to-background" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/55 via-transparent to-background/35" />

      <div
        className="absolute inset-0 -z-10 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='64' height='64' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23000000'%3E%3Cpath d='M39 36v-5h-2v5h-5v2h5v5h2v-5h5v-2h-5zM39 7V2h-2v5h-5v2h5v5h2V9h5V7h-5zM8 36v-5H6v5H1v2h5v5h2v-5h5v-2H8zM8 7V2H6v5H1v2h5v5h2V9h5V7H8z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <RevealHeading
          as="h1"
          className="font-serif text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl"
        >
          {title}
        </RevealHeading>
        {subtitle ? (
          <RevealBlock className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl" delay={0.14}>
            {subtitle}
          </RevealBlock>
        ) : null}
        <RevealBlock
          className="mx-auto mt-8 h-px w-28 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent"
          delay={0.22}
        />
      </div>
    </section>
  )
}
