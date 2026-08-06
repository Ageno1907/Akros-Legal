"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calculator,
  Heart,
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
    icon: Landmark,
    name: "Constitutional & Appellate Writs",
    slug: "constitutional-appellate-writs",
    description: "SLPs, writ petitions, and statutory appeals before Supreme Court & High Courts.",
  },
  {
    icon: Briefcase,
    name: "Civil Litigation & Property Disputes",
    slug: "civil-litigation-recovery",
    description: "Injunctions, title disputes, Order XXXVII summary suits, and decree execution.",
  },
  {
    icon: Shield,
    name: "Criminal Law, Bails & Trial Strategy",
    slug: "criminal-law-bails-trial-strategy",
    description: "Regular/anticipatory bails, quashing FIRs (BNSS), and trial court defense.",
  },
  {
    icon: Shield,
    name: "White-Collar Defense",
    slug: "white-collar-defense",
    description: "PMLA, corporate fraud, EOW, CBI, and ED investigation defense.",
  },
  {
    icon: Briefcase,
    name: "Commercial Litigation",
    slug: "commercial-litigation",
    description: "Commercial recovery suits, Sec 138 NI Act, and swift decree execution.",
  },
  {
    icon: Landmark,
    name: "Banking, NBFCs & Asset Recovery",
    slug: "banking-nbfcs-asset-recovery",
    description: "Empanelled counsel for Kotak, Baroda, PNB; SARFAESI & DRT litigation.",
  },
  {
    icon: Scale,
    name: "Dispute Resolution & Arbitration",
    slug: "dispute-resolution",
    description: "Domestic/international commercial arbitration & Section 34/36 proceedings.",
  },
  {
    icon: Landmark,
    name: "Insolvency & Bankruptcy (IBC)",
    slug: "bankruptcy-insolvency",
    description: "NCLT/NCLAT representation, CIRP, and corporate restructuring.",
  },
  {
    icon: Users,
    name: "Service Matters & Public Employment",
    slug: "service-matters-public-employment",
    description: "CAT tribunal litigation, service disputes, suspension, and pension claims.",
  },
  {
    icon: Users,
    name: "Employment & Labour Relations",
    slug: "employment-labour-industrial-relations",
    description: "POSH frameworks, workforce restructurings, and labor tribunal litigation.",
  },
  {
    icon: TreePine,
    name: "Environmental Law & NGT Practice",
    slug: "environmental-infrastructure-law",
    description: "NGT litigation, environmental clearances, and pollution compliance.",
  },
  {
    icon: Heart,
    name: "Matrimonial & Family Law",
    slug: "matrimonial-family-law",
    description: "Divorce, child custody, alimony, and domestic violence litigation.",
  },
  {
    icon: FileShield,
    name: "Consumer Protection & Product Liability",
    slug: "consumer-protection-product-liability",
    description: "District, SCDRC, and NCDRC defect & service deficiency litigation.",
  },
  {
    icon: Briefcase,
    name: "MSME Litigation & Payment Recovery",
    slug: "msme-litigation-payment-recovery",
    description: "MSEFC facilitation council applications and statutory interest recovery.",
  },
  {
    icon: Building2,
    name: "Regulatory Boards (RERA, DRT)",
    slug: "regulatory-boards-specialized-tribunals",
    description: "RERA, REAT, DRT, and specialized regulatory board litigation.",
  },
  {
    icon: Building2,
    name: "Contract Architecture & Structuring",
    slug: "contract-architecture-business-structuring",
    description: "Bespoke commercial agreements, JVs, SHAs, and entity incorporation.",
  },
  {
    icon: Lightbulb,
    name: "Intellectual Property & Technology",
    slug: "intellectual-property-technology",
    description: "Trademark, copyright, patent registration, licensing, and enforcement.",
  },
  {
    icon: Calculator,
    name: "Tax & Regulatory Compliance",
    slug: "tax-regulatory-compliance",
    description: "ITAT, CESTAT, direct & indirect tax litigation, and GST advisory.",
  },
  {
    icon: FileShield,
    name: "Insurance & Risk Management",
    slug: "insurance-risk-management",
    description: "Policy repudiation litigation, D&O claims, and coverage disputes.",
  },
]

export function HomePracticeAreas() {
  return (
    <section className="section-shell relative bg-gradient-to-b from-background via-ivory/30 to-background py-28 lg:py-36">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <ScrollAnimation>
            <span className="mb-4 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-gold font-serif">
              <span className="h-0.5 w-8 rounded-full bg-gold" />
              Practice Areas
              <span className="h-0.5 w-8 rounded-full bg-gold" />
            </span>
          </ScrollAnimation>

          <RevealHeading
            as="h2"
            className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl"
          >
            Delivering Clarity and Confidence
          </RevealHeading>

          <ScrollAnimation delay={150}>
            <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-muted-foreground font-serif">
              Our comprehensive legal practice spans across specialized practice areas, ensuring expert partner-led representation across every legal mandate.
            </p>
          </ScrollAnimation>
        </div>

        <div className="mb-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {practiceAreas.map((area, index) => (
            <motion.div
              key={area.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: (index % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={`/expertise/${area.slug}`}
                className="luxury-panel card-hover group relative block h-full overflow-hidden rounded-[1.6rem] p-6 transition-all duration-300 hover:border-gold/40 border border-border/80 shadow-sm"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gold/8 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className="mb-4 w-fit rounded-2xl bg-gold/10 p-3 transition-colors duration-300 group-hover:bg-gold/20 text-gold">
                      <area.icon className="h-6 w-6" />
                    </div>

                    <h3 className="mb-2 font-serif font-bold text-lg leading-tight text-foreground transition-colors duration-300 group-hover:text-gold">
                      {area.name}
                    </h3>

                    <p className="mb-4 line-clamp-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">{area.description}</p>
                  </div>

                  <div className="flex items-center text-xs font-semibold text-gold font-serif pt-2 border-t border-border/40">
                    <span>Learn Details</span>
                    <ArrowRight className="ml-auto h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <ScrollAnimation className="text-center">
          <Magnetic>
            <Button
              asChild
              size="lg"
              className="h-13 rounded-xl bg-gradient-to-r from-gold to-gold-dark px-8 text-white shadow-lg transition-all duration-300 hover:shadow-xl font-serif text-sm"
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
