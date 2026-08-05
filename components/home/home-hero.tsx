"use client"

import { useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import {
  ArrowRight,
  Briefcase,
  Landmark,
  Scale,
  ShieldCheck,
  User,
  Users,
} from "lucide-react"
import { RevealBlock } from "@/components/animations/reveal-block"
import { RevealHeading } from "@/components/animations/reveal-heading"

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
    shouldReduceMotion ? ["0%", "0%"] : ["0%", "10%"],
  )

  return (
    <section id="hero" ref={heroRef} className="relative w-full overflow-hidden bg-[#f6f4ed] pt-20">
      {/* Main Hero Container */}
      <div className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between">
        {/* Background Image on Right */}
        <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/hero-image.png"
            alt="Akros Legal courthouse law office background"
            fill
            priority
            className="object-cover object-right lg:object-[88%]"
          />
        </motion.div>

        {/* Gradient Mask to Fade Softly from Left Warm Ivory (#f6f4ed) to Right Image */}
        <div className="absolute inset-0 z-10 pointer-events-none bg-[linear-gradient(to_right,#f6f4ed_0%,#f6f4ed_40%,rgba(246,244,237,0.7)_55%,transparent_76%)]" />

        {/* Hero Content */}
        <div className="relative z-20 mx-auto w-full max-w-7xl px-6 py-12 lg:px-8 flex-1 flex flex-col justify-center">
          <div className="max-w-xl">
            {/* Category Tag */}
            <RevealBlock>
              <span className="font-serif text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#a37b3e] uppercase">
                AKROS LEGAL • The Pinnacle of Legal Solutions
              </span>
            </RevealBlock>

            {/* Main Headline */}
            <RevealHeading
              as="h1"
              className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-[#1c1a17] leading-[1.15] tracking-tight"
              delay={0.06}
            >
              Delivering Clarity.
              <br />
              Instilling Confidence.
              <br />
              <span className="text-[#a37b3e]">Governed by Integrity.</span>
            </RevealHeading>

            {/* Gold Line Accent */}
            <RevealBlock delay={0.1}>
              <div className="mt-5 mb-6 h-[2.5px] w-14 rounded-full bg-[#a37b3e]" />
            </RevealBlock>

            {/* Subtitle Description */}
            <RevealBlock className="font-serif text-base sm:text-lg leading-relaxed text-[#5c564d] font-normal text-justify" delay={0.16}>
              In classical Greek, AKROS (Greek: ἄκρος) signifies the peak—the highest point of attainment. We deliver structured legal counsel, robust dispute strategy, and proactive compliance frameworks tailored to safeguard your business and personal interests.
            </RevealBlock>

            {/* Action Buttons */}
            <RevealBlock className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center font-serif" delay={0.22}>
              <Link
                href="/expertise"
                className="inline-flex items-center justify-center gap-2 rounded bg-[#a37b3e] hover:bg-[#8e682e] px-7 py-3.5 text-sm sm:text-base font-medium text-white shadow-sm transition-colors"
              >
                Explore Our Practice Areas
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded border border-[#a37b3e]/60 bg-[#f4efe6] hover:bg-[#eae3d5] px-7 py-3.5 text-sm sm:text-base font-medium text-[#1c1a17] shadow-sm transition-colors"
              >
                Request Consultation
              </Link>
            </RevealBlock>

            {/* Practice Areas Bar (5 Grid Columns separated by vertical lines) */}
            <RevealBlock delay={0.28} className="mt-12 font-serif">
              <div className="border-t border-[#e2dcd0] pt-6">
                <div className="grid grid-cols-5 divide-x divide-[#e2dcd0] text-center">
                  {practiceItems.map((item) => (
                    <div key={item.label} className="flex flex-col items-center justify-center px-1 sm:px-2 py-1 gap-2">
                      <item.icon className="h-6 w-6 text-[#a37b3e]" />
                      <span className="font-serif text-xs sm:text-sm font-semibold text-[#1c1a17]">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>

        {/* Bottom Dark Statistics Bar */}
        <div className="relative z-20 w-full bg-[#181614] border-t border-white/10 py-8 text-white font-serif">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-white/15">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center justify-center text-center px-4 ${idx > 0 ? "pt-4 md:pt-0" : ""
                    }`}
                >
                  <stat.icon className="h-7 w-7 text-[#a37b3e] mb-2" />
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {stat.value}
                  </span>
                  <span className="mt-1 font-serif text-[0.7rem] sm:text-xs font-semibold tracking-widest text-white/80 uppercase">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
