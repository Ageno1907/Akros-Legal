"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollAnimation } from "@/components/scroll-animation"

const founders = [
  {
    name: "Adv. Achint Kumar",
    role: "Founder",
    expertise: "Civil • Constitutional • Matrimonial Expertise",
    image: "/professional-male-lawyer-portrait-indian-formal.jpg",
    description:
      "First-generation advocate with extensive practice across civil, criminal, and constitutional litigation before the Supreme Court of India, High Courts, and statutory tribunals.",
  },
  {
    name: "Adv. Lisha Sharma",
    role: "Co-Founder",
    expertise: "Civil • Corporate • Commercial Expertise",
    image: "/professional-female-lawyer-portrait-indian-formal.jpg",
    description:
      "Accomplished co-founder specializing in insolvency & bankruptcy matters, corporate arrangements, commercial recoveries, and high-stakes negotiations.",
  },
]

const associates = [
  {
    name: "Legal Associate",
    role: "Associate",
    description: "Experienced in litigation and corporate advisory",
  },
  {
    name: "Legal Associate",
    role: "Associate",
    description: "Specializing in dispute resolution and compliance",
  },
]

export function AboutTeam() {
  return (
    <section className="py-24 bg-gradient-to-b from-ivory/30 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <ScrollAnimation>
            <span className="inline-flex items-center gap-2 text-gold text-sm font-semibold tracking-wider uppercase mb-4">
              <span className="w-8 h-0.5 bg-gold rounded-full" />
              Our Team
              <span className="w-8 h-0.5 bg-gold rounded-full" />
            </span>
          </ScrollAnimation>

          <ScrollAnimation delay={100}>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
              Meet Our Legal Professionals
            </h2>
          </ScrollAnimation>

          <ScrollAnimation delay={200}>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Our team combines decades of legal experience with fresh perspectives, ensuring comprehensive and
              innovative legal solutions.
            </p>
          </ScrollAnimation>
        </div>

        {/* Founders */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {founders.map((founder, index) => (
            <ScrollAnimation key={founder.name} delay={index * 150}>
              <div className="group bg-card border border-border/50 rounded-xl overflow-hidden hover:border-gold/30 hover:shadow-xl transition-all duration-500 card-hover">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={founder.image || "/placeholder.svg"}
                    alt={founder.name}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <div className="inline-block px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-semibold">
                      {founder.role}
                    </div>
                    <div className="text-xs text-gold font-medium font-serif italic">
                      [{founder.expertise}]
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">{founder.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{founder.description}</p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Associates */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {associates.map((associate, index) => (
            <ScrollAnimation key={index} delay={index * 100}>
              <div className="bg-card border border-border/50 rounded-xl p-6 text-center hover:border-gold/30 hover:shadow-lg transition-all duration-300">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold/10 to-gold/5 flex items-center justify-center">
                  <span className="text-gold font-serif text-2xl font-bold">{associate.name.charAt(0)}</span>
                </div>
                <div className="text-gold text-sm font-medium mb-1">{associate.role}</div>
                <h3 className="font-semibold text-foreground mb-2">{associate.name}</h3>
                <p className="text-muted-foreground text-sm">{associate.description}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* CTA */}
        <ScrollAnimation className="text-center">
          <p className="text-muted-foreground mb-4 text-lg">Interested in joining our team of legal professionals?</p>
          <Button
            asChild
            className="h-12 px-6 bg-gradient-to-r from-gold to-gold-dark text-white hover:from-gold-dark hover:to-gold shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <Link href="/career">
              View Career Opportunities
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </ScrollAnimation>
      </div>
    </section>
  )
}
