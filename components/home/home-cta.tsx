"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Mail, Phone } from "lucide-react"
import { Magnetic } from "@/components/animations/magnetic"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { Button } from "@/components/ui/button"
import { ScrollAnimation } from "@/components/scroll-animation"

export function HomeCTA() {
  return (
    <section className="section-shell relative overflow-hidden py-28">
      <div className="absolute inset-0 -z-20">
        <Image
          src="/modern-glass-building-architecture-light-elegant-m.jpg"
          alt="Akros Legal office exterior"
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
              Get Started
              <span className="h-0.5 w-8 rounded-full bg-gold" />
            </span>
          </ScrollAnimation>

          <ScrollAnimation delay={100}>
            <RevealHeading
              as="h2"
              className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl"
            >
              Ready to Discuss Your Legal Needs?
            </RevealHeading>
          </ScrollAnimation>

          <ScrollAnimation delay={200}>
            <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Our team of experienced legal professionals is ready to provide strategic counsel and vigorous
              representation for your legal matters.
            </p>
          </ScrollAnimation>

          <ScrollAnimation delay={300}>
            <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Magnetic>
                <Button
                  asChild
                  size="lg"
                  className="group h-14 bg-gradient-to-r from-gold to-gold-dark px-8 text-base text-white shadow-lg transition-all duration-300 hover:shadow-xl"
                >
                  <Link href="/contact">
                    Request a Consultation
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-14 border-2 border-gold/30 bg-white/80 px-8 text-base text-foreground backdrop-blur-sm transition-all duration-300 hover:border-gold/50 hover:bg-gold/5"
                >
                  <Link href="/expertise">Explore Our Services</Link>
                </Button>
              </Magnetic>
            </div>
          </ScrollAnimation>

          <ScrollAnimation delay={400}>
            <div className="flex flex-col items-center justify-center gap-8 sm:flex-row">
              <a
                href="tel:8588061334"
                className="group premium-link flex items-center gap-3 text-muted-foreground transition-colors hover:text-gold"
              >
                <div className="rounded-lg bg-gold/10 p-2.5 transition-colors group-hover:bg-gold/20">
                  <Phone className="h-5 w-5 text-gold" />
                </div>
                <span className="font-medium">8588061334</span>
              </a>

              <div className="hidden h-8 w-px bg-border sm:block" />

              <a
                href="mailto:akroslegal@gmail.com"
                className="group premium-link flex items-center gap-3 text-muted-foreground transition-colors hover:text-gold"
              >
                <div className="rounded-lg bg-gold/10 p-2.5 transition-colors group-hover:bg-gold/20">
                  <Mail className="h-5 w-5 text-gold" />
                </div>
                <span className="font-medium">akroslegal@gmail.com</span>
              </a>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
