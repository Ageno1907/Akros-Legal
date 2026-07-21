"use client"

import Link from "next/link"
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calculator,
  Heart,
  Home,
  Landmark,
  Lightbulb,
  LucideShield as FileShield,
  Scale,
  Shield,
  TreePine,
  Users,
} from "lucide-react"
import { Magnetic } from "@/components/animations/magnetic"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { Button } from "@/components/ui/button"
import { ScrollAnimation } from "@/components/scroll-animation"

const practiceAreas = [
  {
    icon: Briefcase,
    name: "Civil Litigation & Recovery",
    slug: "civil-litigation-recovery",
    description: "Commercial and personal dispute resolution, recovery proceedings, and execution.",
  },
  {
    icon: Shield,
    name: "White-Collar Crime & Criminal Defense",
    slug: "white-collar-crime-criminal-defense",
    description: "Defense in complex financial crimes, FIR, bail, trial, and appeals.",
  },
  {
    icon: Building2,
    name: "Agreements & Corporate Governance",
    slug: "agreements-corporate-governance",
    description: "JV agreements, SHA, SLA, outside GC, and risk-mitigation drafting.",
  },
  {
    icon: Landmark,
    name: "Bankruptcy & Insolvency",
    slug: "bankruptcy-insolvency",
    description: "NCLT/NCLAT representation, restructuring, and IBC matters.",
  },
  {
    icon: Home,
    name: "Real Estate & Property Law",
    slug: "real-estate-property-law",
    description: "Title due diligence, RERA compliance, and land acquisition.",
  },
  {
    icon: Scale,
    name: "Dispute Resolution",
    slug: "dispute-resolution",
    description: "Domestic and international arbitration, mediation, and conciliation.",
  },
  {
    icon: Lightbulb,
    name: "Intellectual Property & Technology",
    slug: "intellectual-property-technology",
    description: "Trademark, copyright, patent registration and litigation.",
  },
  {
    icon: Users,
    name: "Employment & Labour Relations",
    slug: "employment-labour-industrial-relations",
    description: "Termination disputes, compliance, and industrial litigation.",
  },
  {
    icon: Calculator,
    name: "Tax & Regulatory Compliance",
    slug: "tax-regulatory-compliance",
    description: "Tax advisory, tax litigation, and compliance matters.",
  },
  {
    icon: FileShield,
    name: "Insurance & Risk Management",
    slug: "insurance-risk-management",
    description: "Policy disputes, claim enforcement, and technical interpretation.",
  },
  {
    icon: TreePine,
    name: "Environmental & Infrastructure Law",
    slug: "environmental-infrastructure-law",
    description: "Environmental clearances, land acquisition, and infrastructure contracts.",
  },
  {
    icon: Heart,
    name: "Matrimonial & Family Law",
    slug: "matrimonial-family-law",
    description: "Divorce, maintenance, custody, and domestic violence matters.",
  },
]

export function HomePracticeAreas() {
  return (
    <section className="section-shell relative bg-gradient-to-b from-background to-ivory/30 py-28">
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23000000' fillOpacity='1' fillRule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <ScrollAnimation>
            <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold">
              <span className="h-0.5 w-8 rounded-full bg-gold" />
              Practice Areas
              <span className="h-0.5 w-8 rounded-full bg-gold" />
            </span>
          </ScrollAnimation>

          <ScrollAnimation delay={100}>
            <RevealHeading
              as="h2"
              className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl"
            >
              Delivering Clarity and Confidence
            </RevealHeading>
          </ScrollAnimation>

          <ScrollAnimation delay={200}>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Our comprehensive legal services span across twelve specialized practice areas, ensuring expert
              representation for all your legal needs.
            </p>
          </ScrollAnimation>
        </div>

        <div className="mb-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {practiceAreas.map((area, index) => (
            <ScrollAnimation key={area.slug} delay={index * 50}>
              <Link
                href={`/expertise/${area.slug}`}
                className="luxury-panel card-hover group relative block h-full overflow-hidden rounded-[1.5rem] p-6 transition-all duration-500 hover:border-gold/30"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative">
                  <div className="mb-4 w-fit rounded-2xl bg-gradient-to-br from-gold/10 to-gold/5 p-3 transition-all duration-300 group-hover:from-gold/20 group-hover:to-gold/10">
                    <area.icon className="h-6 w-6 text-gold" />
                  </div>

                  <h3 className="mb-2 leading-tight text-foreground transition-colors duration-300 group-hover:text-gold">
                    {area.name}
                  </h3>

                  <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{area.description}</p>

                  <div className="flex translate-y-2 items-center text-sm font-medium text-gold opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    Learn More
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation className="text-center">
          <Magnetic>
            <Button
              asChild
              size="lg"
              className="h-12 bg-gradient-to-r from-gold to-gold-dark px-8 text-white shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              <Link href="/expertise">
                View All Practice Areas
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </Magnetic>
        </ScrollAnimation>
      </div>
    </section>
  )
}
