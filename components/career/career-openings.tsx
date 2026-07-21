"use client"

import { ArrowRight, Briefcase, CheckCircle2, Clock, GraduationCap, MapPin } from "lucide-react"
import { Magnetic } from "@/components/animations/magnetic"
import { RevealBlock } from "@/components/animations/reveal-block"
import { RevealHeading } from "@/components/animations/reveal-heading"

const openings = [
  {
    title: "Legal Associates",
    type: "Full-time",
    location: "Noida, India",
    description:
      "We are seeking talented legal associates with strong academic credentials, excellent research and drafting skills, and a deep commitment to client service.",
    requirements: [
      "LLB or LLM from a recognized university",
      "0 to 5 years of relevant experience",
      "Strong research and analytical skills",
      "Excellent written and oral communication",
      "Proficiency in legal drafting",
    ],
  },
  {
    title: "Internship Program",
    type: "Internship",
    location: "Noida, India",
    description:
      "Our internship program offers law students practical exposure to live matters, close collaboration with senior lawyers, and a structured view of professional practice.",
    requirements: [
      "Currently pursuing LLB or LLM",
      "Strong academic record",
      "Excellent research abilities",
      "Good communication skills",
      "Minimum 4-week commitment",
    ],
  },
]

export function CareerOpenings() {
  return (
    <section className="section-shell bg-gradient-to-b from-secondary/45 via-ivory/30 to-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="mx-auto mb-12 max-w-3xl text-center">
          <span className="text-primary text-sm font-semibold tracking-[0.28em] uppercase">Current Opportunities</span>
          <RevealHeading as="h2" className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
            Open Roles
          </RevealHeading>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Explore our current openings and find the role that best fits your ambitions, experience, and preferred
            path into premium legal practice.
          </p>
        </RevealBlock>

        <div className="grid gap-8 md:grid-cols-2">
          {openings.map((opening, index) => (
            <RevealBlock key={opening.title} delay={0.08 + index * 0.08}>
              <div className="luxury-panel card-hover flex h-full flex-col rounded-[1.75rem] p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="gold-ring flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90">
                      {opening.type === "Full-time" ? (
                        <Briefcase className="h-5 w-5 text-gold" />
                      ) : (
                        <GraduationCap className="h-5 w-5 text-gold" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-foreground">{opening.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{opening.type} opportunity</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted-foreground">
                  <span className="rounded-full border border-border/70 bg-white/80 px-3 py-1.5">
                    <span className="inline-flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gold" />
                      {opening.type}
                    </span>
                  </span>
                  <span className="rounded-full border border-border/70 bg-white/80 px-3 py-1.5">
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gold" />
                      {opening.location}
                    </span>
                  </span>
                </div>

                <p className="mt-6 leading-relaxed text-muted-foreground">{opening.description}</p>

                <div className="mt-8 flex-1">
                  <h4 className="font-semibold text-foreground">What we are looking for</h4>
                  <ul className="mt-4 space-y-3">
                    {opening.requirements.map((requirement) => (
                      <li key={requirement} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold" />
                        <span>{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Magnetic className="mt-8 w-full sm:w-auto">
                  <a
                    href="#apply"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/30 bg-white px-5 py-3 text-sm font-medium text-foreground transition-all hover:border-gold/50 hover:text-gold sm:w-auto"
                  >
                    Apply for this Role
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Magnetic>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  )
}
