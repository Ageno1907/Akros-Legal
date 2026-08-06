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
  { num: "01", label: "Litigation", icon: Landmark },
  { num: "02", label: "Arbitration", icon: Scale },
  { num: "03", label: "Commercial Recoveries", icon: Briefcase },
  { num: "04", label: "Corporate Governance", icon: Users },
  { num: "05", label: "Advisory", icon: ShieldCheck },
]

const stats = [
  { icon: Users, value: "15+", label: "YEARS OF COMBINED PRACTICE" },
  { icon: Briefcase, value: "500+", label: "MATTERS & CASES HANDLED" },
  { icon: Scale, value: "20+", label: "PRACTICE SPECIALIZATIONS" },
  { icon: ShieldCheck, value: "Partner-Led", label: "RESULT-ORIENTED ADVOCACY" },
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
    shouldReduceMotion ? ["0%", "0%"] : ["0%", "12%"],
  )

  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.75],
    shouldReduceMotion ? [1, 1] : [1, 0],
  )

  return (
    <section id="hero" ref={heroRef} className="relative w-full overflow-hidden bg-[#f6f4ed] pt-24 lg:pt-28">
      {/* 12-Column Main Hero Grid */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-20 mx-auto w-full max-w-7xl px-6 lg:px-8 pt-4 pb-12 flex-1 flex flex-col justify-between"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column (Columns 1-7): Editorial Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Category Tag */}
            <RevealBlock>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#a37b3e]/30 bg-white/90 px-4 py-1.5 backdrop-blur-md shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#a37b3e] animate-pulse" />
                <span className="font-serif text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#a37b3e] uppercase">
                  AKROS LEGAL • THE PINNACLE OF LEGAL SOLUTIONS
                </span>
              </div>
            </RevealBlock>

            {/* Display Headline */}
            <RevealHeading
              as="h1"
              className="font-serif leading-[1.08] tracking-tight"
              delay={0.06}
            >
              <span className="font-serif italic font-normal text-[#a37b3e] block text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] mb-1">
                Welcome to
              </span>
              <span className="text-[#1c1a17] font-bold block text-4xl sm:text-5xl md:text-6xl lg:text-[4.4rem]">
                Akros Legal
              </span>
            </RevealHeading>

            {/* Gold Line Accent */}
            <RevealBlock delay={0.12}>
              <div className="h-[2.5px] w-20 rounded-full bg-gradient-to-r from-[#a37b3e] to-[#c6a15b]" />
            </RevealBlock>

            {/* Subtitle Description */}
            <RevealBlock className="font-serif text-base sm:text-lg leading-relaxed text-[#5c564d] font-normal text-justify max-w-xl" delay={0.18}>
              We deliver structured legal counsel, robust dispute strategy, and proactive compliance frameworks tailored to safeguard your business and personal interests. Led by an Advocate-on-Record of the Supreme Court of India alongside seasoned litigators and corporate advisors, we combine analytical precision, data-driven foresight, and time-honored ethics to navigate complex legal landscapes across India.
            </RevealBlock>

            {/* Action Buttons */}
            <RevealBlock className="pt-2 flex flex-col gap-4 sm:flex-row sm:items-center font-serif" delay={0.24}>
              <Magnetic strength={12}>
                <Link
                  href="/expertise"
                  className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-[#a37b3e] px-7 py-3.5 text-sm sm:text-base font-medium text-white shadow-md transition-all duration-300 hover:bg-[#8e682e] hover:shadow-lg"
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
                  className="inline-flex items-center justify-center rounded-xl border border-[#a37b3e]/60 bg-[#f4efe6] hover:bg-[#eae3d5] px-7 py-3.5 text-sm sm:text-base font-medium text-[#1c1a17] shadow-xs transition-colors duration-300"
                >
                  Request Consultation
                </Link>
              </Magnetic>
            </RevealBlock>
          </div>

          {/* Right Column (Columns 8-12): Offset Architectural Framing */}
          <div className="lg:col-span-5 relative">
            <RevealBlock delay={0.15}>
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Background Parallax Image Frame */}
                <motion.div
                  style={{ y: backgroundY }}
                  className="relative overflow-hidden rounded-[2.5rem] border border-[#a37b3e]/25 bg-white p-2 shadow-[0_24px_60px_-25px_rgba(37,31,20,0.25)]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem]">
                    <Image
                      src="/images/hero-image.png"
                      alt="Akros Legal courthouse law office background"
                      fill
                      priority
                      className="object-cover filter contrast-[1.04] brightness-[1.01]"
                    />
                    {/* Layered Vignette Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#181614]/60 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#f6f4ed]/30 via-transparent to-transparent pointer-events-none" />
                  </div>
                </motion.div>

                {/* Decorative Geometry Accents */}
                <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-[2rem] border-2 border-[#a37b3e]/20 -z-10 hidden sm:block" />
                <div className="absolute -top-4 -left-4 h-24 w-24 rounded-[2rem] bg-[#a37b3e]/10 -z-10 hidden sm:block" />
              </div>
            </RevealBlock>
          </div>
        </div>

        {/* Minimalist Sub-Navigation Ticker Ribbon */}
        <RevealBlock delay={0.28} className="mt-14 font-serif">
          <div className="border-t border-[#e2dcd0] pt-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 lg:divide-x lg:divide-[#e2dcd0] text-center">
              {practiceItems.map((item) => (
                <div
                  key={item.label}
                  className="group flex items-center justify-center gap-2 px-3 py-2 rounded-xl transition-all duration-300 hover:bg-white/60 hover:shadow-xs cursor-default"
                >
                  <span className="font-serif text-xs font-bold text-[#a37b3e] opacity-80">{item.num}.</span>
                  <item.icon className="h-4 w-4 text-[#a37b3e] shrink-0" />
                  <span className="font-serif text-xs sm:text-sm font-semibold text-[#1c1a17] group-hover:text-[#a37b3e] transition-colors line-clamp-1">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </RevealBlock>

        {/* Scroll Indicator Cue */}
        <div className="relative z-20 flex justify-center pt-8 pb-2 pointer-events-auto">
          <a
            href="#about-section"
            className="flex items-center gap-2 text-xs font-serif font-semibold uppercase tracking-[0.2em] text-[#a37b3e]/80 hover:text-[#a37b3e] transition-colors py-2"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#a37b3e]" />
          </a>
        </div>
      </motion.div>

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
                  labelClassName="mt-1 font-serif text-[0.68rem] sm:text-xs font-semibold tracking-widest text-white/80 uppercase"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
