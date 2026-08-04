"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Building2,
  Cpu,
  Zap,
  Plane,
  ShoppingBag,
  ShieldCheck,
  Factory,
  Layers,
  FileSignature,
  TrendingUp,
  Scale,
  Briefcase,
  Lightbulb,
  Gavel,
  CheckCircle2,
} from "lucide-react"
import { Magnetic } from "@/components/animations/magnetic"
import { ParallaxMedia } from "@/components/animations/parallax-media"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { Button } from "@/components/ui/button"
import { ScrollAnimation } from "@/components/scroll-animation"
import { SectionDivider } from "@/components/section-divider"
import { cn } from "@/lib/utils"

const sectors = [
  { icon: Plane, title: "Aviation", desc: "Aviation regulations & transactional advisory" },
  { icon: ShoppingBag, title: "E-commerce", desc: "Platform compliance, consumer law & digital trade" },
  { icon: Building2, title: "Construction & Infrastructure", desc: "EP contracts, disputes & project advisory" },
  { icon: Zap, title: "Energy", desc: "Renewable energy, power sector regulations & disputes" },
  { icon: Cpu, title: "Fintech", desc: "Digital payments, RBI guidelines & financial tech" },
  { icon: ShieldCheck, title: "Insurance", desc: "Claim disputes, risk assessment & regulatory compliance" },
  { icon: Factory, title: "Manufacturing", desc: "Industrial compliance, supply chain & liability" },
]

const corporateOutlookItems = [
  { icon: Layers, title: "Corporate Restructuring", desc: "Insolvency, IBC advisory & corporate reorganization" },
  { icon: FileSignature, title: "Contract Negotiation & Drafting", desc: "Bespoke commercial agreements & risk mitigation" },
  { icon: TrendingUp, title: "Mergers & Acquisitions", desc: "End-to-end M&A, due diligence & statutory filings" },
  { icon: ShieldCheck, title: "Compliance & Risk Management", desc: "Regulatory audit, governance & board advisory" },
  { icon: Briefcase, title: "Venture Capital & Private Investment", desc: "Term sheets, fund raising & investor rights" },
  { icon: Lightbulb, title: "Intellectual Property Strategy", desc: "Trademark, IP protection & commercialization" },
  { icon: Gavel, title: "Corporate & Commercial Dispute Resolution", desc: "Arbitration, litigation & pre-dispute strategy" },
]

export function HomeAbout() {
  const [activeTab, setActiveTab] = useState<"sectors" | "corporate">("sectors")

  return (
    <section className="section-shell relative overflow-hidden bg-gradient-to-b from-background via-ivory/50 to-background py-28">
      <div className="absolute top-0 right-0 h-96 w-96 translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-96 w-96 -translate-x-1/2 translate-y-1/2 rounded-full bg-gold/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Intro Grid */}
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <ScrollAnimation direction="left" className="relative">
            <div className="relative">
              <ParallaxMedia className="relative" mask="editorial">
                <div className="overflow-hidden rounded-[2.5rem] shadow-[0_28px_70px_-38px_rgba(37,31,20,0.3)] border border-border/60">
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
                <div className="luxury-panel rounded-[1.8rem] p-3 shadow-2xl border border-gold/30">
                  <div className="overflow-hidden rounded-[1.3rem]">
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
              <span className="mb-4 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                <span className="h-0.5 w-8 rounded-full bg-gold" />
                Apex Legal Advisory
              </span>
            </ScrollAnimation>

            <RevealHeading
              as="h2"
              className="font-serif text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl"
            >
              AKROS: Apex Legal Strategists
            </RevealHeading>

            <ScrollAnimation delay={120}>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-foreground/90 font-medium">
                AKROS, drawn from the Greek term for “summit,” embodies our legal practice rooted in thoroughness,
                accuracy, and thoughtful advocacy. This guiding principle shapes our risk evaluation, strategy
                formulation, and client representation in intricate legal challenges.
              </p>
            </ScrollAnimation>

            <ScrollAnimation delay={220}>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                As legal landscapes shift, we deliver comprehensive services—from initial pre-litigation assessments to
                advocacy in the Supreme Court of India, High Courts, and specialized Tribunals. Our unwavering commitment
                centers on protecting client objectives via rigorous analysis, meticulous planning, and direct,
                results-driven representation.
              </p>
            </ScrollAnimation>

            <ScrollAnimation delay={320}>
              <div className="mt-8 p-6 rounded-2xl bg-gold/8 border border-gold/25 luxury-panel">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-gold/15 text-gold">
                    <Scale className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-foreground">Strategic Precision</h4>
                    <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">
                      We combine structured analysis with forward-looking strategy to navigate challenges and pursue
                      outcomes aligned with our clients’ objectives.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation delay={400}>
              <Magnetic className="mt-8">
                <Button
                  asChild
                  className="group h-13 rounded-xl bg-gradient-to-r from-gold to-gold-dark px-7 text-white shadow-lg transition-all duration-300 hover:shadow-xl"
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

        <SectionDivider variant="ornament" className="my-24" />

        {/* Practice Showcase: Sectoral Insight vs Corporate Outlook */}
        <div className="space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <ScrollAnimation>
              <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Comprehensive Expertise
              </span>
            </ScrollAnimation>
            <RevealHeading as="h3" className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
              Sectoral Insight & Corporate Outlook
            </RevealHeading>
            <p className="mt-4 text-muted-foreground text-base leading-relaxed">
              Leveraging deep industry experience and commercial clarity to support clients across complex legal and
              regulatory frameworks.
            </p>

            {/* Toggle Tabs */}
            <div className="mt-8 flex justify-center">
              <div className="inline-flex max-w-full flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl bg-card border border-border/80 shadow-md">
                <button
                  onClick={() => setActiveTab("sectors")}
                  className={cn(
                    "px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium text-xs sm:text-base transition-all duration-300 flex items-center gap-2",
                    activeTab === "sectors"
                      ? "bg-gradient-to-r from-gold to-gold-dark text-white shadow-lg"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Building2 className="h-4 w-4 shrink-0" />
                  <span>Sectoral Insight Across Industries</span>
                </button>

                <button
                  onClick={() => setActiveTab("corporate")}
                  className={cn(
                    "px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium text-xs sm:text-base transition-all duration-300 flex items-center gap-2",
                    activeTab === "corporate"
                      ? "bg-gradient-to-r from-gold to-gold-dark text-white shadow-lg"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Briefcase className="h-4 w-4 shrink-0" />
                  <span>Corporate & Commercial Advisory</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bento Grid */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 min-h-[520px]"
          >
            {activeTab === "sectors"
              ? sectors.map((item) => (
                  <div
                    key={item.title}
                    className="luxury-panel card-hover group h-full min-h-[240px] rounded-[1.8rem] p-6 border border-border/70 hover:border-gold/50 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="mb-5 w-fit rounded-2xl bg-gold/10 p-3.5 transition-colors group-hover:bg-gold/20 text-gold">
                        <item.icon className="h-6 w-6" />
                      </div>
                      <h4 className="mb-2 text-lg font-bold text-foreground font-serif">{item.title}</h4>
                      <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-border/40 flex items-center text-xs font-semibold text-gold">
                      <span>Sector Practice</span>
                      <CheckCircle2 className="ml-auto h-4 w-4 text-gold/60" />
                    </div>
                  </div>
                ))
              : corporateOutlookItems.map((item) => (
                  <div
                    key={item.title}
                    className="luxury-panel card-hover group h-full min-h-[240px] rounded-[1.8rem] p-6 border border-border/70 hover:border-gold/50 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="mb-5 w-fit rounded-2xl bg-gold/10 p-3.5 transition-colors group-hover:bg-gold/20 text-gold">
                        <item.icon className="h-6 w-6" />
                      </div>
                      <h4 className="mb-2 text-lg font-bold text-foreground font-serif">{item.title}</h4>
                      <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-border/40 flex items-center text-xs font-semibold text-gold">
                      <span>Commercial Advisory</span>
                      <CheckCircle2 className="ml-auto h-4 w-4 text-gold/60" />
                    </div>
                  </div>
                ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
