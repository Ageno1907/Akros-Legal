"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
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
  description = "Our team of experienced legal professionals is ready to provide strategic counsel and vigorous representation for your legal matters.",
  primaryButtonText = "Request a Consultation",
  primaryButtonHref = "/contact",
  secondaryButtonText = "Explore Our Services",
  secondaryButtonHref = "/expertise",
}: CTASectionProps) {
  return (
    <section className="section-shell relative overflow-hidden py-28">
      <div className="absolute inset-0 -z-20">
        <Image
          src="/modern-glass-building-architecture-light-elegant-m.jpg"
          alt="Akros Legal office background"
          fill
          className="object-cover"
        />
      </div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/95 to-background/80" />
      <div className="absolute top-0 right-0 h-96 w-96 translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollAnimation>
            <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold">
              <span className="h-0.5 w-8 rounded-full bg-gold" />
              {tagline}
              <span className="h-0.5 w-8 rounded-full bg-gold" />
            </span>
          </ScrollAnimation>

          <ScrollAnimation delay={100}>
            <RevealHeading
              as="h2"
              className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl"
            >
              {title}
            </RevealHeading>
          </ScrollAnimation>

          <ScrollAnimation delay={200}>
            <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {description}
            </p>
          </ScrollAnimation>

          <ScrollAnimation delay={300}>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row font-serif">
              <Magnetic>
                <Link
                  href={primaryButtonHref}
                  className="inline-flex items-center justify-center gap-2 h-14 rounded-xl bg-[#a37b3e] hover:bg-[#8e682e] px-8 text-base font-medium text-white shadow-md transition-all hover:shadow-lg"
                >
                  {primaryButtonText}
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Magnetic>
              {secondaryButtonText && (
                <Magnetic>
                  <Link
                    href={secondaryButtonHref}
                    className="inline-flex items-center justify-center gap-2 h-14 rounded-xl border-2 border-[#a37b3e]/60 bg-white/90 hover:bg-[#a37b3e] text-[#1c1a17] hover:text-white px-8 text-base font-medium transition-all shadow-sm"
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
