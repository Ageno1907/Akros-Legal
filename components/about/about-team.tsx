"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Scale, Building2, UserCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollAnimation } from "@/components/scroll-animation"

export function AboutTeam() {
  return (
    <section className="py-24 bg-[#f9f8f3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <ScrollAnimation>
            <span className="inline-flex items-center gap-2 text-[#a37b3e] text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              <span className="w-8 h-0.5 bg-[#a37b3e] rounded-full" />
              OUR TEAM
              <span className="w-8 h-0.5 bg-[#a37b3e] rounded-full" />
            </span>
          </ScrollAnimation>

          <ScrollAnimation delay={100}>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#1c1a17] mb-4">
              Meet Our Legal Professionals
            </h2>
          </ScrollAnimation>

          <ScrollAnimation delay={200}>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              Our team combines decades of legal experience with fresh perspectives, ensuring comprehensive and
              innovative legal solutions.
            </p>
          </ScrollAnimation>
        </div>

        {/* Card 1: Adv. Achint Kumar (Founder) */}
        <ScrollAnimation delay={100} className="mb-12">
          <div className="relative overflow-hidden rounded-3xl border border-[#e5dfd3] bg-[#f6f4ed] shadow-lg">
            {/* Background Watermark SVG */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none">
              <Scale className="w-96 h-96 text-[#1c1a17]" />
            </div>

            <div className="flex flex-col lg:flex-row items-stretch">
              {/* Image Container with Soft Gradient Overlay (Left) */}
              <div className="relative w-full lg:w-[42%] min-h-[380px] sm:min-h-[460px] bg-[#f6f4ed] shrink-0 overflow-hidden">
                <Image
                  src="/professional-male-lawyer-portrait-indian-formal.jpg"
                  alt="Adv. Achint Kumar"
                  fill
                  priority
                  className="object-cover object-top"
                />
                {/* Narrow Horizontal Gradient Fade on right edge only */}
                <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-28 lg:w-32 bg-gradient-to-r from-transparent to-[#f6f4ed] pointer-events-none hidden lg:block" />
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-[#f6f4ed] lg:hidden pointer-events-none" />
              </div>

              {/* Content Area (Right) */}
              <div className="relative z-10 flex-1 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  {/* Tag */}
                  <div className="mb-3">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#a37b3e]">
                      FOUNDER
                    </span>
                    <div className="h-0.5 w-8 bg-[#a37b3e] mt-1" />
                  </div>

                  {/* Name */}
                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1c1a17] mb-3">
                    Adv. Achint Kumar
                  </h3>

                  {/* Subtitle / Practice Areas */}
                  <div className="py-2.5 border-y border-[#e5dfd3]/80 my-4 inline-block w-full">
                    <p className="text-xs sm:text-sm font-bold tracking-[0.18em] text-[#a37b3e] uppercase">
                      CIVIL LITIGATION • CRIMINAL LAW • CONSTITUTIONAL LAW
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-foreground/80 leading-relaxed text-justify mb-5">
                    First-generation advocate with extensive practice across civil, criminal, and constitutional
                    litigation before the Supreme Court of India, High Courts, and statutory tribunals.
                  </p>

                  {/* Quote Block */}
                  <div className="relative pl-4 border-l-2 border-[#a37b3e] my-6">
                    <p className="font-serif italic text-sm sm:text-base text-foreground/90">
                      &ldquo;Justice requires precision, strategy and unwavering commitment.&rdquo;
                    </p>
                  </div>
                </div>

                {/* Bottom Stats Grid */}
                <div className="pt-6 border-t border-[#e5dfd3] grid grid-cols-3 gap-4 text-left">
                  <div className="pr-4 border-r border-[#e5dfd3]">
                    <UserCheck className="h-5 w-5 text-[#a37b3e] mb-1.5" />
                    <div className="font-serif text-xl sm:text-2xl font-bold text-[#1c1a17]">15+</div>
                    <div className="text-[0.65rem] sm:text-xs font-semibold tracking-wider text-[#a37b3e] uppercase mt-0.5">
                      YEARS OF EXPERIENCE
                    </div>
                  </div>

                  <div className="px-2 sm:px-4 border-r border-[#e5dfd3]">
                    <Scale className="h-5 w-5 text-[#a37b3e] mb-1.5" />
                    <div className="font-serif text-xl sm:text-2xl font-bold text-[#1c1a17]">500+</div>
                    <div className="text-[0.65rem] sm:text-xs font-semibold tracking-wider text-[#a37b3e] uppercase mt-0.5">
                      CASES HANDLED
                    </div>
                  </div>

                  <div className="pl-2 sm:pl-4">
                    <Building2 className="h-5 w-5 text-[#a37b3e] mb-1.5" />
                    <div className="font-serif text-base sm:text-xl font-bold text-[#1c1a17] leading-tight">
                      Supreme Court
                    </div>
                    <div className="text-[0.65rem] sm:text-xs font-semibold tracking-wider text-[#a37b3e] uppercase mt-0.5">
                      & HIGH COURTS
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollAnimation>

        {/* Card 2: Adv. Lisha Sharma (Co-Founder) */}
        <ScrollAnimation delay={200} className="mb-16">
          <div className="relative overflow-hidden rounded-3xl border border-[#e5dfd3] bg-[#f6f4ed] shadow-lg">
            {/* Background Watermark SVG */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none">
              <Scale className="w-96 h-96 text-[#1c1a17]" />
            </div>

            <div className="flex flex-col-reverse lg:flex-row items-stretch">
              {/* Content Area (Left) */}
              <div className="relative z-10 flex-1 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  {/* Tag */}
                  <div className="mb-3">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#a37b3e]">
                      CO-FOUNDER
                    </span>
                    <div className="h-0.5 w-8 bg-[#a37b3e] mt-1" />
                  </div>

                  {/* Name */}
                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1c1a17] mb-3">
                    Adv. Lisha Sharma
                  </h3>

                  {/* Subtitle / Practice Areas */}
                  <div className="py-2.5 border-y border-[#e5dfd3]/80 my-4 inline-block w-full">
                    <p className="text-xs sm:text-sm font-bold tracking-[0.18em] text-[#a37b3e] uppercase">
                      CORPORATE LAW • COMMERCIAL LITIGATION • INSOLVENCY
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-foreground/80 leading-relaxed text-justify mb-5">
                    Accomplished co-founder specializing in insolvency & bankruptcy matters, corporate arrangements,
                    commercial recoveries, and high-stakes negotiations.
                  </p>

                  {/* Quote Block */}
                  <div className="relative pl-4 border-l-2 border-[#a37b3e] my-6">
                    <p className="font-serif italic text-sm sm:text-base text-foreground/90">
                      &ldquo;Integrity, diligence, and strategic foresight form the cornerstone of every resolution.&rdquo;
                    </p>
                  </div>
                </div>

                {/* Bottom Stats Grid */}
                <div className="pt-6 border-t border-[#e5dfd3] grid grid-cols-3 gap-4 text-left">
                  <div className="pr-4 border-r border-[#e5dfd3]">
                    <UserCheck className="h-5 w-5 text-[#a37b3e] mb-1.5" />
                    <div className="font-serif text-xl sm:text-2xl font-bold text-[#1c1a17]">15+</div>
                    <div className="text-[0.65rem] sm:text-xs font-semibold tracking-wider text-[#a37b3e] uppercase mt-0.5">
                      YEARS OF EXPERIENCE
                    </div>
                  </div>

                  <div className="px-2 sm:px-4 border-r border-[#e5dfd3]">
                    <Scale className="h-5 w-5 text-[#a37b3e] mb-1.5" />
                    <div className="font-serif text-xl sm:text-2xl font-bold text-[#1c1a17]">500+</div>
                    <div className="text-[0.65rem] sm:text-xs font-semibold tracking-wider text-[#a37b3e] uppercase mt-0.5">
                      CASES HANDLED
                    </div>
                  </div>

                  <div className="pl-2 sm:pl-4">
                    <Building2 className="h-5 w-5 text-[#a37b3e] mb-1.5" />
                    <div className="font-serif text-base sm:text-xl font-bold text-[#1c1a17] leading-tight">
                      Supreme Court
                    </div>
                    <div className="text-[0.65rem] sm:text-xs font-semibold tracking-wider text-[#a37b3e] uppercase mt-0.5">
                      & HIGH COURTS
                    </div>
                  </div>
                </div>
              </div>

              {/* Image Container with Soft Gradient Overlay (Right) */}
              <div className="relative w-full lg:w-[42%] min-h-[380px] sm:min-h-[460px] bg-[#f6f4ed] shrink-0 overflow-hidden">
                <Image
                  src="/professional-female-lawyer-portrait-indian-formal.jpg"
                  alt="Adv. Lisha Sharma"
                  fill
                  priority
                  className="object-cover object-top"
                />
                {/* Narrow Horizontal Gradient Fade on left edge only */}
                <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-28 lg:w-32 bg-gradient-to-l from-transparent to-[#f6f4ed] pointer-events-none hidden lg:block" />
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-[#f6f4ed] lg:hidden pointer-events-none" />
              </div>
            </div>
          </div>
        </ScrollAnimation>

        {/* CTA */}
        <ScrollAnimation className="text-center">
          <p className="text-muted-foreground mb-4 text-base sm:text-lg">
            Interested in joining our team of legal professionals?
          </p>
          <Button
            asChild
            className="h-12 px-7 bg-[#a37b3e] hover:bg-[#8e682e] text-white shadow-md hover:shadow-lg transition-all duration-300 font-serif"
          >
            <Link href="/career">
              View Career Opportunities
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </ScrollAnimation>
      </div>
    </section>
  )
}
