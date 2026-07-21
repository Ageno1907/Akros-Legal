"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Award, Scale, Shield, Target } from "lucide-react"
import { Magnetic } from "@/components/animations/magnetic"
import { ParallaxMedia } from "@/components/animations/parallax-media"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { Button } from "@/components/ui/button"
import { ScrollAnimation } from "@/components/scroll-animation"
import { SectionDivider } from "@/components/section-divider"

const features = [
  {
    icon: Shield,
    title: "Peak Professionalism",
    description: "Upholding the highest standards of legal practice and ethical conduct.",
  },
  {
    icon: Target,
    title: "Strategic Precision",
    description: "Every case approached with meticulous planning and tactical acumen.",
  },
  {
    icon: Award,
    title: "Unwavering Integrity",
    description: "Commitment to transparency, honesty, and principled representation.",
  },
  {
    icon: Scale,
    title: "Result-Oriented Advocacy",
    description: "Focused on achieving the best possible outcomes for our clients.",
  },
]

export function HomeAbout() {
  return (
    <section className="section-shell relative overflow-hidden bg-gradient-to-b from-background via-ivory/50 to-background py-28">
      <div className="absolute top-0 right-0 h-96 w-96 translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-96 w-96 -translate-x-1/2 translate-y-1/2 rounded-full bg-gold/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <ScrollAnimation direction="left" className="relative">
            <div className="relative">
              <ParallaxMedia className="relative" mask="editorial">
                <div className="overflow-hidden rounded-[2rem] shadow-[0_28px_70px_-38px_rgba(37,31,20,0.3)]">
                  <Image
                    src="/elegant-law-library-books-warm-lighting-wooden-she.jpg"
                    alt="Akros Legal law library"
                    width={600}
                    height={500}
                    className="object-cover"
                  />
                </div>
              </ParallaxMedia>

              <ScrollAnimation delay={180} className="absolute -bottom-10 -right-6 hidden md:block">
                <div className="luxury-panel rounded-[1.5rem] p-3">
                  <div className="overflow-hidden rounded-[1.1rem]">
                    <Image
                      src="/greek-columns-marble-classical-architecture.jpg"
                      alt="Classical architecture"
                      width={200}
                      height={200}
                      className="h-40 w-40 object-cover"
                    />
                  </div>
                </div>
              </ScrollAnimation>

              <div className="absolute top-10 -left-4 hidden h-36 w-1 rounded-full bg-gradient-to-b from-gold to-transparent lg:block" />
            </div>
          </ScrollAnimation>

          <div>
            <ScrollAnimation>
              <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold">
                <span className="h-0.5 w-8 rounded-full bg-gold" />
                About Akros Legal
              </span>
            </ScrollAnimation>

            <RevealHeading
              as="h2"
              className="font-serif text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl"
            >
              Leading Legal Advisors and Litigation Experts
            </RevealHeading>

            <ScrollAnimation delay={120}>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                The name &quot;AKROS&quot; is derived from the Greek word meaning &quot;pinnacle&quot; or
                &quot;summit.&quot; Our firm embodies this philosophy, representing the highest point in legal advocacy
                and the peak of professional excellence.
              </p>
            </ScrollAnimation>

            <ScrollAnimation delay={220}>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                As laws evolve and complexities deepen, from pre-litigation risk assessment to definitive advocacy
                before the Supreme Court, High Courts, and specialized Tribunals, our focus remains steadfast:
                protecting our clients&apos; interests with the intellectual rigor that our name demands.
              </p>
            </ScrollAnimation>

            <ScrollAnimation delay={320}>
              <Magnetic className="mt-8">
                <Button
                  asChild
                  className="group h-12 bg-gradient-to-r from-gold to-gold-dark px-6 text-white shadow-lg transition-all duration-300 hover:shadow-xl"
                >
                  <Link href="/about">
                    Learn More About Us
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </Magnetic>
            </ScrollAnimation>
          </div>
        </div>

        <SectionDivider variant="ornament" className="my-20" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <ScrollAnimation key={feature.title} delay={index * 100}>
              <div className="luxury-panel card-hover group h-full rounded-[1.5rem] p-6">
                <div className="mb-5 w-fit rounded-2xl bg-gold/10 p-3 transition-colors group-hover:bg-gold/18">
                  <feature.icon className="h-7 w-7 text-gold" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
