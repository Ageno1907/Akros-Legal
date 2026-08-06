"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ShieldCheck } from "lucide-react"
import { Magnetic } from "@/components/animations/magnetic"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { ScrollAnimation } from "@/components/scroll-animation"

interface CTASectionProps {
  tagline?: string
  title?: string
  description?: string
  primaryButtonText?: string
  primaryButtonHref?: string
  secondaryButtonText?: string
  secondaryButtonHref?: string
}

export function CTASection({
  tagline = "Get Started",
  title = "Ready to Discuss Your Legal Needs?",
  description = "Our team of seasoned legal professionals is prepared to provide partner-led counsel, airtight dispute strategy, and vigorous courtroom advocacy.",
  primaryButtonText = "Request a Consultation",
  primaryButtonHref = "/contact",
  secondaryButtonText = "Explore Practice Areas",
  secondaryButtonHref = "/expertise",
}: CTASectionProps) {
  return (
    <section className="section-shell relative overflow-hidden py-28 lg:py-36 bg-[#181614] text-white">
      <div className="absolute inset-0 z-0 opacity-20">
        <Image
          src="/modern-glass-building-architecture-light-elegant-m.jpg"
          alt="Akros Legal office background"
          fill
          className="object-cover filter contrast-[1.1] grayscale"
        />
      </div>

      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(198,161,91,0.18)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 right-0 h-96 w-96 translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollAnimation>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 backdrop-blur-md">
              <ShieldCheck className="h-4 w-4 text-gold" />
              <span className="font-serif text-xs uppercase tracking-[0.22em] text-gold font-semibold">
                {tagline}
              </span>
            </div>
          </ScrollAnimation>

          <RevealHeading
            as="h2"
            className="font-serif text-3xl font-bold text-white md:text-4xl lg:text-5xl leading-tight"
          >
            {title}
          </RevealHeading>

          <ScrollAnimation delay={150}>
            <p className="mx-auto mb-10 mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80 font-serif">
              {description}
            </p>
          </ScrollAnimation>

          <ScrollAnimation delay={250}>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row font-serif">
              <Magnetic strength={12}>
                <Link
                  href={primaryButtonHref}
                  className="group relative inline-flex items-center justify-center gap-2.5 h-14 rounded-xl bg-gradient-to-r from-[#a37b3e] to-[#c6a15b] hover:from-[#8e682e] hover:to-[#a37b3e] px-8 text-base font-medium text-white shadow-lg transition-all duration-300 hover:shadow-xl overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {primaryButtonText}
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
                </Link>
              </Magnetic>

              {secondaryButtonText && (
                <Magnetic strength={10}>
                  <Link
                    href={secondaryButtonHref}
                    className="inline-flex items-center justify-center gap-2 h-14 rounded-xl border border-white/30 bg-white/5 hover:bg-white/15 text-white px-8 text-base font-medium backdrop-blur-md transition-all duration-300 shadow-sm"
                  >
                    {secondaryButtonText}
                  </Link>
                </Magnetic>
              )}
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
