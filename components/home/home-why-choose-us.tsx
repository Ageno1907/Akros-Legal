"use client"

import Image from "next/image"
import { CheckCircle2 } from "lucide-react"
import { CountUpStat } from "@/components/animations/count-up-stat"
import { ParallaxMedia } from "@/components/animations/parallax-media"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { ScrollAnimation } from "@/components/scroll-animation"

const reasons = [
  { title: "Formidable & Assertive", desc: "Commanding courtrooms and arbitrations with sharp legal strategy and resolute advocacy." },
  { title: "Pragmatic & Action-driven", desc: "Delivering direct, execution-ready legal solutions that resolve complex problems without delay." },
  { title: "Clean & Contemporary", desc: "Combining modern tech-driven research with streamlined, transparent, and agile client workflows." },
  { title: "Formal & Established", desc: "Upholding the highest standards of professional ethics, dignity, and statutory rigor." },
  { title: "Enterprise & Risk-focused", desc: "Proactively safeguarding corporate continuity and assets by neutralizing statutory and operational risks." },
  { title: "Commercial Realism", desc: "Aligning every legal recommendation directly with your practical business and financial goals." },
  { title: "Preemptive Risk Mitigation", desc: "Identifying statutory exposure and contractual vulnerabilities early to protect client interests." },
  { title: "Conflict & Cost Efficiency", desc: "Structuring legal processes to minimize unnecessary litigation expenses and shorten turnaround times." },
  { title: "Uncompromising Diligence", desc: "Every matter receives partner-led focus, exhaustive research, and precise drafting on every matter." },
]

const stats = [
  { value: "15+", label: "Years Combined Experience" },
  { value: "500+", label: "Cases Handled" },
  { value: "20+", label: "Practice Areas" },
  { value: "100%", label: "Partner-Led Focus" },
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
                OUR PRACTICE APPROACH
              </span>
            </ScrollAnimation>

            <ScrollAnimation delay={100}>
              <RevealHeading
                as="h2"
                className="font-serif text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl"
              >
                Our Practice Approach
              </RevealHeading>
            </ScrollAnimation>

            <ScrollAnimation delay={200}>
              <p className="mb-8 text-lg leading-relaxed text-muted-foreground text-justify">
                At Akros Legal, our approach is anchored in strategic preparation, statutory mastery, and uncompromising legal quality across every mandate we handle.
              </p>
            </ScrollAnimation>

            <ul className="space-y-4">
              {reasons.map((reason, index) => (
                <ScrollAnimation key={reason.title} delay={250 + index * 40}>
                  <li className="group flex items-start gap-3">
                    <div className="mt-1 rounded-full bg-gold/10 p-1 transition-colors group-hover:bg-gold/20 shrink-0">
                      <CheckCircle2 className="h-4 w-4 text-gold" />
                    </div>
                    <div>
                      <strong className="text-foreground font-semibold font-serif">{reason.title}: </strong>
                      <span className="leading-relaxed text-muted-foreground text-sm">{reason.desc}</span>
                    </div>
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
