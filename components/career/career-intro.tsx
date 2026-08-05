"use client"

import { Award, Target, TrendingUp, Users } from "lucide-react"
import { RevealBlock } from "@/components/animations/reveal-block"
import { RevealHeading } from "@/components/animations/reveal-heading"

const benefits = [
  {
    icon: Target,
    title: "Challenging Work",
    description: "Work on disputes, advisory matters, and strategy-led briefs that accelerate real courtroom judgment.",
  },
  {
    icon: Users,
    title: "Mentorship",
    description: "Collaborate closely with senior advocates who value rigorous thinking and careful drafting.",
  },
  {
    icon: TrendingUp,
    title: "Growth",
    description: "Build deep domain exposure across litigation, advisory, research, and client-facing responsibilities.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Join a team that prizes preparation, integrity, and premium client service in every detail.",
  },
]

export function CareerIntro() {
  return (
    <section className="section-shell py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <RevealBlock>
              <span className="text-primary text-sm font-semibold tracking-[0.28em] uppercase">AKROS LEGAL CAREERS</span>
            </RevealBlock>
            <RevealHeading
              as="h2"
              className="mt-4 max-w-2xl font-serif text-3xl font-bold text-foreground md:text-4xl"
            >
              Welcome to AKROS LEGAL Career Page
            </RevealHeading>
            <RevealBlock className="mt-6 max-w-2xl space-y-4 leading-relaxed text-muted-foreground" delay={0.12}>
              <p className="text-base sm:text-lg font-medium text-foreground">
                We are always looking for the next generation of legal minds. AKROS LEGAL offers a high-performance environment built on high-impact courtroom exposure, a culture of meritocracy, and the opportunity to work on landmark cases.
              </p>
              <p>
                Our teams work across litigation, corporate advisory, and documentation-heavy mandates, giving legal associates and interns a grounded understanding of how strategy, research, and execution come together in courtroom advocacy.
              </p>
              <p>
                If you value intellectual rigor, polished drafting, and a high-trust professional environment, we look forward to reviewing your application and potentially welcoming you to the Akros Legal family.
              </p>
            </RevealBlock>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <RevealBlock key={benefit.title} delay={0.08 + index * 0.06}>
                <div className="luxury-panel card-hover h-full rounded-[1.5rem] p-6">
                  <div className="gold-ring flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90">
                    <benefit.icon className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-foreground">{benefit.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
