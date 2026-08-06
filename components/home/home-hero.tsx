"use client"

import { useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import {
  ArrowDown,
  ArrowRight,
  Briefcase,
  Landmark,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react"
import { RevealBlock } from "@/components/animations/reveal-block"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { CountUpStat } from "@/components/animations/count-up-stat"
import { Magnetic } from "@/components/animations/magnetic"

const practiceItems = [
  { icon: Landmark, label: "Litigation" },
  { icon: Scale, label: "Arbitration" },
  { icon: Briefcase, label: "Commercial Recoveries" },
  { icon: Users, label: "Corporate Governance" },
  { icon: ShieldCheck, label: "Advisory" },
]

const stats = [
  { icon: Users, value: "15+", label: "YEARS OF EXPERIENCE" },
  { icon: Briefcase, value: "500+", label: "CASES HANDLED" },
  { icon: Scale, value: "20+", label: "PRACTICE AREAS" },
  { icon: ShieldCheck, value: "Partner-Led", label: "RESULT ORIENTED" },
]

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ["0%", "0%"] : ["0%", "14%"],
  )

  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.7],
    shouldReduceMotion ? [1, 1] : [1, 0],
  )

  return (
    <section id="hero" ref={heroRef} className="relative w-full overflow-hidden bg-[#f6f4ed] pt-20">
      {/* Main Hero Container */}
      <div className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between">
        {/* Parallax Background Image on Right */}
        <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/hero-image.png"
            alt="Akros Legal courthouse law office background"
            fill
            priority
            className="object-cover object-right lg:object-[88%] filter contrast-[1.03] brightness-[1.01]"
          />
        </motion.div>

        {/* Multi-layered Editorial Gradient Mask */}
        <div className="absolute inset-0 z-10 pointer-events-none bg-[linear-gradient(to_right,#f6f4ed_0%,#f6f4ed_42%,rgba(246,244,237,0.72)_58%,transparent_80%)]" />
        <div className="absolute inset-0 z-10 pointer-events-none bg-[linear-gradient(to_top,#f6f4ed_0%,transparent_22%)]" />

        {/* Hero Content */}
        <motion.div
          style={{ opacity: contentOpacity }}
          className="relative z-20 mx-auto w-full max-w-7xl px-6 py-12 lg:px-8 flex-1 flex flex-col justify-center"
        >
          <div className="max-w-xl">
            {/* Category Tag */}
            <RevealBlock>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#a37b3e]/30 bg-white/80 px-4 py-1.5 backdrop-blur-md shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#a37b3e] animate-pulse" />
                <span className="font-serif text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#a37b3e] uppercase">
                  AKROS LEGAL • The Pinnacle of Legal Solutions
                </span>
              </div>
            </RevealBlock>

            {/* Main Headline */}
            <RevealHeading
              as="h1"
              className="mt-6 font-serif leading-[1.15] tracking-tight"
              delay={0.06}
            >
              <span className="font-serif italic font-normal text-[#a37b3e] block text-3xl sm:text-4xl md:text-5xl mb-2">
                Welcome to
              </span>
              <span className="text-[#1c1a17] font-bold block text-4xl sm:text-5xl md:text-6xl lg:text-[4rem]">
                Akros Legal
              </span>
            </RevealHeading>

            {/* Gold Line Accent */}
            <RevealBlock delay={0.12}>
              <div className="mt-5 mb-6 h-[2.5px] w-16 rounded-full bg-gradient-to-r from-[#a37b3e] to-[#c6a15b]" />
            </RevealBlock>

            {/* Subtitle Description */}
            <RevealBlock className="font-serif text-base sm:text-lg leading-relaxed text-[#5c564d] font-normal text-justify" delay={0.18}>
              In classical Greek, AKROS (Greek: ἄκρος) signifies the peak—the highest point of attainment. We deliver structured legal counsel, robust dispute strategy, and proactive compliance frameworks tailored to safeguard your business and personal interests.
            </RevealBlock>

            {/* Action Buttons */}
            <RevealBlock className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center font-serif" delay={0.24}>
              <Magnetic strength={12}>
                <Link
                  href="/expertise"
                  className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded bg-[#a37b3e] px-7 py-3.5 text-sm sm:text-base font-medium text-white shadow-md transition-all duration-300 hover:bg-[#8e682e] hover:shadow-lg"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Our Practice Areas
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
                </Link>
              </Magnetic>

              <Magnetic strength={10}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded border border-[#a37b3e]/60 bg-[#f4efe6] hover:bg-[#eae3d5] px-7 py-3.5 text-sm sm:text-base font-medium text-[#1c1a17] shadow-xs transition-colors duration-300"
                >
                  Request Consultation
                </Link>
              </Magnetic>
            </RevealBlock>

            {/* Practice Areas Bar */}
            <RevealBlock delay={0.3} className="mt-12 font-serif">
              <div className="border-t border-[#e2dcd0] pt-6">
                <div className="grid grid-cols-5 divide-x divide-[#e2dcd0] text-center">
                  {practiceItems.map((item) => (
                    <div
                      key={item.label}
                      className="group flex flex-col items-center justify-center px-1 sm:px-2 py-1 gap-2 transition-transform duration-300 hover:-translate-y-0.5 cursor-default"
                    >
                      <item.icon className="h-6 w-6 text-[#a37b3e] transition-colors duration-300 group-hover:text-[#8e682e]" />
                      <span className="font-serif text-xs sm:text-sm font-semibold text-[#1c1a17] group-hover:text-[#a37b3e] transition-colors">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>
          </div>
        </motion.div>

        {/* Scroll Indicator Cue */}
        <div className="relative z-20 flex justify-center pb-4 pointer-events-auto">
          <a
            href="#about-section"
            className="flex items-center gap-2 text-xs font-serif font-semibold uppercase tracking-[0.2em] text-[#a37b3e]/70 hover:text-[#a37b3e] transition-colors py-2"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </div>

        {/* Bottom Dark Statistics Bar */}
        <div className="relative z-20 w-full bg-[#181614] border-t border-white/10 py-8 text-white font-serif">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-white/15">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center justify-center text-center px-4 ${
                    idx > 0 ? "pt-4 md:pt-0" : ""
                  }`}
                >
                  <stat.icon className="h-7 w-7 text-[#a37b3e] mb-2" />
                  <CountUpStat
                    value={stat.value}
                    label={stat.label}
                    valueClassName="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight"
                    labelClassName="mt-1 font-serif text-[0.7rem] sm:text-xs font-semibold tracking-widest text-white/80 uppercase"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
