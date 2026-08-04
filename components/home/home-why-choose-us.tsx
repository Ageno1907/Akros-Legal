"use client"

import Image from "next/image"
import { CheckCircle2 } from "lucide-react"
import { CountUpStat } from "@/components/animations/count-up-stat"
import { ParallaxMedia } from "@/components/animations/parallax-media"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { ScrollAnimation } from "@/components/scroll-animation"

const reasons = [
  "Expert representation before Supreme Court, High Courts, and specialized Tribunals",
  "Comprehensive pre-litigation risk assessment and strategic planning",
  "Cross-functional expertise spanning civil, criminal, and corporate matters",
  "Transparent communication and regular case status updates",
  "Result-oriented approach with proven track record",
  "Personalized attention to every client and case",
]

const stats = [
  { value: "15+", label: "Years Combined Experience" },
  { value: "500+", label: "Cases Handled" },
  { value: "12", label: "Practice Areas" },
  { value: "98%", label: "Client Satisfaction" },
]

export function HomeWhyChooseUs() {
  return (
    <section className="section-shell relative overflow-hidden bg-gradient-to-b from-ivory/30 via-background to-ivory/30 py-28">
      <div className="absolute top-1/2 left-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <ScrollAnimation direction="left" className="relative">
            <div className="relative">
              <ParallaxMedia className="rounded-[2rem]" mask="editorial">
                <div className="overflow-hidden rounded-[2rem] shadow-[0_28px_70px_-38px_rgba(37,31,20,0.3)]">
                  <Image
                    src="/professional-lawyers-team-meeting-modern-office-el.jpg"
                    alt="Akros Legal team discussion"
                    width={800}
                    height={600}
                    className="object-cover"
                  />
                </div>
              </ParallaxMedia>

              <div className="luxury-panel absolute -bottom-8 left-4 right-4 rounded-[1.5rem] p-6 backdrop-blur-xl md:left-8 md:right-8">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {stats.map((stat, index) => (
                    <CountUpStat
                      key={stat.label}
                      value={stat.value}
                      label={stat.label}
                      delay={index * 0.08}
                      className="sm:text-center"
                      valueClassName="text-2xl md:text-3xl"
                      labelClassName="mt-1 text-[0.68rem] tracking-[0.18em]"
                    />
                  ))}
                </div>
              </div>
            </div>
          </ScrollAnimation>

          <div className="pt-12 lg:pt-0 lg:pl-8">
            <ScrollAnimation>
              <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold">
                <span className="h-0.5 w-8 rounded-full bg-gold" />
                Why Choose Us
              </span>
            </ScrollAnimation>

            <ScrollAnimation delay={100}>
              <RevealHeading
                as="h2"
                className="font-serif text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl"
              >
                Your Trusted Legal Partners
              </RevealHeading>
            </ScrollAnimation>

            <ScrollAnimation delay={200}>
              <p className="mb-8 text-lg leading-relaxed text-muted-foreground text-justify">
                At Akros Legal, we combine legal expertise with strategic thinking to deliver exceptional results. Our
                team of experienced advocates brings together deep knowledge across multiple practice areas.
              </p>
            </ScrollAnimation>

            <ul className="space-y-4">
              {reasons.map((reason, index) => (
                <ScrollAnimation key={reason} delay={300 + index * 50}>
                  <li className="group flex items-start gap-3">
                    <div className="mt-0.5 rounded-full bg-gold/10 p-1 transition-colors group-hover:bg-gold/20">
                      <CheckCircle2 className="h-4 w-4 text-gold" />
                    </div>
                    <span className="leading-relaxed text-foreground/90">{reason}</span>
                  </li>
                </ScrollAnimation>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
