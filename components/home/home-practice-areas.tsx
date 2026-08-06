"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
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
  Building,
  Award,
} from "lucide-react"
import { Magnetic } from "@/components/animations/magnetic"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { Button } from "@/components/ui/button"
import { ScrollAnimation } from "@/components/scroll-animation"
import { cn } from "@/lib/utils"

const practiceCategories = [
  {
    id: "litigation-writs",
    name: "I. Litigation & Writs",
    shortName: "Litigation & Writs",
    description: "Supreme Court, High Courts, and Trial Court advocacy across civil, criminal, and constitutional forums.",
    areas: [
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
        icon: Users,
        name: "Service Matters & Public Employment",
        slug: "service-matters-public-employment",
        description: "CAT tribunal litigation, service disputes, suspension, and pension claims.",
      },
      {
        icon: Heart,
        name: "Matrimonial & Family Law",
        slug: "matrimonial-family-law",
        description: "Divorce, child custody, alimony, and domestic violence litigation.",
      },
    ],
  },
  {
    id: "corporate-ibc",
    name: "II. Corporate & IBC",
    shortName: "Corporate Governance & IBC",
    description: "Corporate restructuring, insolvency proceedings, banking recovery, and commercial contracts.",
    areas: [
      {
        icon: Landmark,
        name: "Insolvency & Bankruptcy (IBC)",
        slug: "bankruptcy-insolvency",
        description: "NCLT/NCLAT representation, CIRP, and corporate restructuring.",
      },
      {
        icon: Landmark,
        name: "Banking, NBFCs & Asset Recovery",
        slug: "banking-nbfcs-asset-recovery",
        description: "Empanelled counsel for Kotak, Baroda, PNB; SARFAESI & DRT litigation.",
      },
      {
        icon: Building2,
        name: "Contract Architecture & Structuring",
        slug: "contract-architecture-business-structuring",
        description: "Bespoke commercial agreements, JVs, SHAs, and entity incorporation.",
      },
      {
        icon: Scale,
        name: "Dispute Resolution & Arbitration",
        slug: "dispute-resolution",
        description: "Domestic/international commercial arbitration & Section 34/36 proceedings.",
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
    ],
  },
  {
    id: "specialized-tribunals",
    name: "III. Specialized Forums",
    shortName: "Specialized Tribunals",
    description: "Representation before specialized statutory boards, tribunals, and regulatory authorities.",
    areas: [
      {
        icon: Building2,
        name: "Regulatory Boards (RERA, DRT)",
        slug: "regulatory-boards-specialized-tribunals",
        description: "RERA, REAT, DRT, and specialized regulatory board litigation.",
      },
      {
        icon: TreePine,
        name: "Environmental Law & NGT Practice",
        slug: "environmental-infrastructure-law",
        description: "NGT litigation, environmental clearances, and pollution compliance.",
      },
      {
        icon: Briefcase,
        name: "MSME Litigation & Payment Recovery",
        slug: "msme-litigation-payment-recovery",
        description: "MSEFC facilitation council applications and statutory interest recovery.",
      },
      {
        icon: Users,
        name: "Employment & Labour Relations",
        slug: "employment-labour-industrial-relations",
        description: "POSH frameworks, workforce restructurings, and labor tribunal litigation.",
      },
      {
        icon: FileShield,
        name: "Consumer Protection & Product Liability",
        slug: "consumer-protection-product-liability",
        description: "District, SCDRC, and NCDRC defect & service deficiency litigation.",
      },
      {
        icon: FileShield,
        name: "Insurance & Risk Management",
        slug: "insurance-risk-management",
        description: "Policy repudiation litigation, D&O claims, and coverage disputes.",
      },
    ],
  },
]

const empanelments = [
  "Kotak Mahindra Bank",
  "Bank of Baroda",
  "Punjab National Bank",
  "Supreme Court of India",
  "High Courts of India",
  "NCLT / NCLAT",
  "DRT / RERA",
  "CAT & NGT",
]

export function HomePracticeAreas() {
  const [activeTab, setActiveTab] = useState(0)
  const currentCategory = practiceCategories[activeTab]

  return (
    <section className="section-shell relative bg-gradient-to-b from-background via-ivory/30 to-background py-28 lg:py-36">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <ScrollAnimation>
            <span className="mb-4 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#a37b3e] font-serif">
              <span className="h-0.5 w-8 rounded-full bg-[#a37b3e]" />
              PRACTICE DOMAINS
              <span className="h-0.5 w-8 rounded-full bg-[#a37b3e]" />
            </span>
          </ScrollAnimation>

          <RevealHeading
            as="h2"
            className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl"
          >
            Categorized Legal Specializations
          </RevealHeading>

          <ScrollAnimation delay={150}>
            <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-muted-foreground font-serif">
              Our practice is organized across three primary legal domains, ensuring partner-led mastery across courtroom disputes, corporate governance, and specialized statutory tribunals.
            </p>
          </ScrollAnimation>

          {/* Category Toggle Tabs */}
          <div className="mt-8 flex justify-center">
            <div className="inline-flex max-w-full flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl bg-card border border-border/80 shadow-md backdrop-blur-md">
              {practiceCategories.map((cat, idx) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(idx)}
                  className={cn(
                    "relative px-5 py-3 rounded-xl font-medium text-xs sm:text-sm transition-all duration-300 flex items-center gap-2 font-serif",
                    activeTab === idx
                      ? "text-white shadow-lg"
                      : "text-muted-foreground hover:text-foreground hover:bg-ivory/50",
                  )}
                >
                  {activeTab === idx && (
                    <motion.div
                      layoutId="activePracticeTabBg"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#a37b3e] to-[#8e682e]"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5 font-bold">
                    {cat.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Institutional Trust & Forum Empanelment Banner */}
        <ScrollAnimation className="mb-14">
          <div className="luxury-panel rounded-2xl p-4 sm:p-6 bg-white/90 border border-[#a37b3e]/25 shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 shrink-0">
              <div className="p-2.5 rounded-xl bg-[#a37b3e]/15 text-[#a37b3e]">
                <Building className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-[#1c1a17]">
                  INSTITUTIONAL EMPANELMENTS & FORUM CREDENTIALS
                </h4>
                <p className="text-xs text-muted-foreground font-serif">
                  Empanelled counsel and active representation across key forums
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 text-xs font-serif font-medium text-[#1c1a17]">
              {empanelments.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#a37b3e]/8 border border-[#a37b3e]/20 px-3 py-1 text-[0.72rem] text-[#a37b3e] font-semibold"
                >
                  <Award className="h-3 w-3 text-[#a37b3e]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </ScrollAnimation>

        {/* Active Category Practice Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategory.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mb-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {currentCategory.areas.map((area, index) => (
              <motion.div
                key={area.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={`/expertise/${area.slug}`}
                  className="luxury-panel card-hover group relative block h-full overflow-hidden rounded-[1.6rem] p-6 transition-all duration-300 hover:border-[#a37b3e]/40 border border-border/80 shadow-sm bg-white"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#a37b3e]/8 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      <div className="mb-4 w-fit rounded-2xl bg-[#a37b3e]/10 p-3 transition-colors duration-300 group-hover:bg-[#a37b3e]/20 text-[#a37b3e]">
                        <area.icon className="h-6 w-6" />
                      </div>

                      <h3 className="mb-2 font-serif font-bold text-lg leading-tight text-foreground transition-colors duration-300 group-hover:text-[#a37b3e]">
                        {area.name}
                      </h3>

                      <p className="mb-4 line-clamp-2 text-xs sm:text-sm leading-relaxed text-muted-foreground font-serif">
                        {area.description}
                      </p>
                    </div>

                    <div className="flex items-center text-xs font-semibold text-[#a37b3e] font-serif pt-2 border-t border-border/40">
                      <span>Examine Practice Details</span>
                      <ArrowRight className="ml-auto h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <ScrollAnimation className="text-center">
          <Magnetic strength={12}>
            <Button
              asChild
              size="lg"
              className="h-13 rounded-xl bg-gradient-to-r from-[#a37b3e] to-[#8e682e] px-8 text-white shadow-lg transition-all duration-300 hover:shadow-xl font-serif text-sm"
            >
              <Link href="/expertise">
                Explore All 19 Practice Areas
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </Magnetic>
        </ScrollAnimation>
      </div>
    </section>
  )
}
