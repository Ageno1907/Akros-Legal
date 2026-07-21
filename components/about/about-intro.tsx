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
                <div className="overflow-hidden rounded-[2rem] shadow-[0_28px_70px_-38px_rgba(37,31,20,0.3)]">
                  <Image
                    src="/elegant-law-library-books-warm-lighting-wooden-she.jpg"
                    alt="Law firm office library"
                    width={700}
                    height={500}
                    className="object-cover"
                  />
                </div>
              </ParallaxMedia>
              <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-[1.25rem] border-2 border-gold/20 -z-10" />
              <div className="absolute -top-4 -left-4 h-24 w-24 rounded-[1.25rem] bg-gold/10 -z-10" />
            </div>
          </ScrollAnimation>

          <div>
            <ScrollAnimation>
              <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold">
                <span className="h-0.5 w-8 rounded-full bg-gold" />
                Our Story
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

            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <ScrollAnimation delay={200}>
                <p>
                  The name <strong className="text-foreground">&quot;AKROS&quot;</strong> is derived from the Greek
                  word meaning &quot;pinnacle&quot; or &quot;summit.&quot; Our firm embodies this philosophy,
                  representing the highest point in legal advocacy and the peak of professional excellence.
                </p>
              </ScrollAnimation>

              <ScrollAnimation delay={300}>
                <p>
                  In an era of rapid regulatory shifts and intricate financial landscapes, legal challenges are no
                  longer confined to the courtroom; they permeate every commercial transaction, professional engagement,
                  and corporate decision. At AKROS LEGAL, we recognize that modern disputes require more than a defense
                  - they require an ascent to a higher strategic ground.
                </p>
              </ScrollAnimation>

              <ScrollAnimation delay={400}>
                <p>
                  As laws evolve and complexities deepen, from pre-litigation risk assessment to definitive advocacy
                  before the Supreme Court, High Courts, and specialized Tribunals, our focus remains steadfast:
                  protecting our clients&apos; interests with the intellectual rigor that our name demands.
                </p>
              </ScrollAnimation>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
