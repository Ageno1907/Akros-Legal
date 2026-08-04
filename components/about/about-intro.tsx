"use client"

import Image from "next/image"
import { ParallaxMedia } from "@/components/animations/parallax-media"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { ScrollAnimation } from "@/components/scroll-animation"

export function AboutIntro() {
  return (
    <section className="section-shell bg-gradient-to-b from-background to-ivory/30 py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <ScrollAnimation direction="left">
            <div className="relative">
              <ParallaxMedia className="relative" mask="editorial">
                <div className="overflow-hidden rounded-[2.5rem] shadow-[0_28px_70px_-38px_rgba(37,31,20,0.3)] border border-border/60">
                  <Image
                    src="/elegant-law-library-books-warm-lighting-wooden-she.jpg"
                    alt="Law firm office library"
                    width={700}
                    height={500}
                    className="object-cover"
                  />
                </div>
              </ParallaxMedia>
              <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-[1.5rem] border-2 border-gold/20 -z-10" />
              <div className="absolute -top-4 -left-4 h-24 w-24 rounded-[1.5rem] bg-gold/10 -z-10" />
            </div>
          </ScrollAnimation>

          <div>
            <ScrollAnimation>
              <span className="mb-4 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                <span className="h-0.5 w-8 rounded-full bg-gold" />
                Our Story & Vision
              </span>
            </ScrollAnimation>

            <ScrollAnimation delay={100}>
              <RevealHeading
                as="h2"
                className="font-serif text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl"
              >
                The Pinnacle of Legal Excellence
              </RevealHeading>
            </ScrollAnimation>

            <div className="mt-6 space-y-5 text-base sm:text-lg leading-relaxed text-muted-foreground text-justify">
              <ScrollAnimation delay={200}>
                <p>
                  Led by dynamic first-generation advocates, we fuse fresh insights, agile mindsets, and relentless
                  drive with time-honored ethics and legal mastery. Powered by AI analytics and data-driven foresight, we
                  tackle India&apos;s evolving legal terrain—from fintech disputes to high-stakes litigation—with
                  unmatched precision.
                </p>
              </ScrollAnimation>

              <ScrollAnimation delay={300}>
                <p>
                  We maintain firm versatility through our seasoned lawyers, trained to navigate complex legal challenges
                  toward consistent, winning outcomes.
                </p>
              </ScrollAnimation>

              <ScrollAnimation delay={400}>
                <p>
                  We uphold the highest standards of legal practice, maintaining unwavering professionalism in every
                  client interaction and court appearance. Our conduct reflects the dignity and seriousness that the
                  legal profession demands.
                </p>
              </ScrollAnimation>

              <ScrollAnimation delay={500}>
                <p>
                  We evolve and integrate—harnessing next-gen AI, real-time insights, and bold tactics to thrive amid
                  shifting legal frontiers. It is this approach that enables us to support our clients with clarity,
                  consistency, and trusted legal guidance.
                </p>
              </ScrollAnimation>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
