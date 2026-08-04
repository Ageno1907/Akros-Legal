"use client"

import { useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, ChevronDown, Scale, ShieldCheck, Sparkles } from "lucide-react"
import { motionTokens } from "@/lib/motion"
import { CountUpStat } from "@/components/animations/count-up-stat"
import { Magnetic } from "@/components/animations/magnetic"
import { ParallaxMedia } from "@/components/animations/parallax-media"
import { RevealBlock } from "@/components/animations/reveal-block"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { Button } from "@/components/ui/button"

const practicePills = [
  "Civil",
  "Criminal",
  "Corporate & Commercial Litigation",
  "Advisory",
  "Solutions",
]

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "500+", label: "Cases Handled" },
  { value: "12", label: "Practice Areas" },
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
    shouldReduceMotion ? ["0%", "0%"] : ["0%", "18%"],
  )
  const textY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -18])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="section-shell relative flex min-h-screen items-center overflow-hidden pt-28 lg:pt-20"
    >
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 -z-30">
        <Image
          src="/elegant-modern-courthouse-interior-light-marble-co.jpg"
          alt="Akros Legal courthouse interior"
          fill
          priority
          className="object-cover opacity-85"
        />
      </motion.div>

      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-background via-background/95 to-background/75" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-background via-transparent to-background/60" />

      <motion.div
        animate={{ backgroundPosition: ["0px 0px", "120px 120px"] }}
        transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
        className="absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23000000'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM36 4V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] xl:gap-20">
          <motion.div style={{ y: textY }} className="max-w-2xl">
            {/* Top Brand Pill */}
            <RevealBlock className="inline-flex items-center gap-3 rounded-full border border-gold/30 bg-gradient-to-r from-gold/10 via-gold/5 to-transparent px-5 py-2.5 backdrop-blur-md">
              <Scale className="h-4 w-4 text-gold" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-gold uppercase">
                Akros Legal Law Offices India
              </span>
            </RevealBlock>

            {/* Main Headline */}
            <RevealHeading
              as="h1"
              className="mt-8 font-serif text-4xl sm:text-5xl font-bold leading-[1.08] text-foreground md:text-6xl xl:text-[4rem] tracking-tight"
              delay={0.06}
            >
              Elevating the Legal Landscape with{" "}
              <span className="text-gold-gradient block mt-1">Strategic Precision</span>
            </RevealHeading>

            {/* Practice Area Badges Bar */}
            <RevealBlock delay={0.14} className="mt-6 flex flex-wrap gap-2 sm:gap-2.5">
              {practicePills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-card/80 px-3 py-1.5 text-xs font-medium text-foreground/90 shadow-sm backdrop-blur-md hover:border-gold/50 hover:text-gold transition-colors"
                >
                  <Sparkles className="h-3 w-3 text-gold/70" />
                  {pill}
                </span>
              ))}
            </RevealBlock>

            {/* Description Subtext */}
            <RevealBlock className="mt-8 text-base sm:text-lg leading-relaxed text-muted-foreground" delay={0.2}>
              Akros Legal is a contemporary Indian law firm redefines clarity, strategy, and technology-enabled legal
              practice. Our practice is defined by structured analysis, focused preparation, and practical legal
              solutions.
            </RevealBlock>

            {/* Action Buttons */}
            <RevealBlock className="mt-10 flex flex-col gap-4 sm:flex-row" delay={0.28}>
              <Magnetic>
                <Button
                  asChild
                  size="lg"
                  className="group h-14 rounded-xl bg-gradient-to-r from-gold to-gold-dark px-8 text-white shadow-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
                >
                  <Link href="/expertise">
                    Explore Our Practice Areas
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                  </Link>
                </Button>
              </Magnetic>

              <Magnetic>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-14 rounded-xl border-2 border-gold/30 bg-card/70 px-8 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:bg-gold/5"
                >
                  <Link href="/contact">Request Consultation</Link>
                </Button>
              </Magnetic>
            </RevealBlock>

            {/* Counter Stats */}
            <div className="mt-14 grid grid-cols-3 gap-6 border-t border-border/60 pt-8">
              {stats.map((stat, index) => (
                <CountUpStat
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  delay={0.34 + index * motionTokens.delays.step}
                  labelClassName="text-[0.7rem] md:text-xs font-medium tracking-wider"
                />
              ))}
            </div>
          </motion.div>

          {/* Right Visual Section */}
          <div className="relative hidden lg:block">
            {!shouldReduceMotion ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-8 right-4 h-40 w-40 rounded-full border border-gold/20"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-10 left-4 h-64 w-64 rounded-full border border-gold/15"
                />
              </>
            ) : null}

            <ParallaxMedia className="relative" travel={motionTokens.parallax.medium}>
              <div className="editorial-mask overflow-hidden rounded-[2.5rem] shadow-[0_34px_80px_-35px_rgba(37,31,20,0.3)] border border-border/60">
                <Image
                  src="/scales-of-justice-golden-elegant-marble-background.jpg"
                  alt="Scales of justice"
                  width={560}
                  height={700}
                  className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
              </div>
            </ParallaxMedia>

            <RevealBlock
              className="luxury-panel absolute -bottom-8 -left-6 max-w-xs rounded-[1.5rem] p-6 backdrop-blur-xl"
              delay={0.24}
              distance={motionTokens.distance.small}
            >
              <div className="flex items-center gap-4">
                <div className="gold-ring rounded-2xl bg-gold/10 p-3.5">
                  <ShieldCheck className="h-7 w-7 text-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm sm:text-base">Apex Legal Advisory</h4>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                    Structured analysis & practical legal solutions for complex challenges.
                  </p>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.8 }}
        onClick={() => {
          const aboutSection = document.getElementById("about")
          if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: "smooth" })
          } else {
            window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
          }
        }}
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-muted-foreground transition-colors hover:text-gold"
      >
        <span className="text-xs uppercase tracking-[0.35em]">Scroll</span>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="flex h-12 w-7 items-start justify-center rounded-full border-2 border-current pt-2"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.button>
    </section>
  )
}
