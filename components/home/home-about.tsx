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
    <section id="about-section" className="section-shell relative overflow-hidden bg-[#f6f4ed] py-28 lg:py-36">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Intro Grid */}
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <ParallaxMedia mask="editorial" className="relative">
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-[0_24px_60px_-25px_rgba(37,31,20,0.25)] border border-[#e2dcd0]">
              <Image
                src="/elegant-law-library-books-warm-lighting-wooden-she.jpg"
                alt="Akros Legal law library"
                width={600}
                height={500}
                className="w-full h-auto object-cover"
              />
              {/* Soft gradient overlays blending image edges seamlessly into background */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#f6f4ed]/70 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#f6f4ed]/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,#f6f4ed/40_100%)] pointer-events-none" />
            </div>
            <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-[2rem] border-2 border-gold/20 -z-10 hidden sm:block" />
            <div className="absolute -top-4 -left-4 h-24 w-24 rounded-[2rem] bg-gold/10 -z-10 hidden sm:block" />
          </ParallaxMedia>

          <div>
            <ScrollAnimation>
              <span className="mb-4 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                <span className="h-0.5 w-8 rounded-full bg-gold" />
                ABOUT THE FIRM
              </span>
            </ScrollAnimation>

            <RevealHeading
              as="h2"
              className="font-serif text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl"
            >
              Delivering Clarity. Instilling Confidence. Governed by Integrity.
            </RevealHeading>

            <ScrollAnimation delay={120}>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-foreground/90 font-medium text-justify">
                In classical Greek, <strong className="text-foreground">AKROS (Greek: ἄκρος)</strong> signifies the peak—the highest point of attainment. It defines our philosophy: striving for the highest standard of advocacy, clarity, and statutory excellence. Also, reflects our commitment to delivering uncompromising legal quality and analytical rigor in every mandate we handle.
              </p>
            </ScrollAnimation>

            <ScrollAnimation delay={220}>
              <p className="mt-5 leading-relaxed text-muted-foreground text-justify">
                Akros Legal is an Indian legal practice committed to providing high-calibre advisory and advocacy. We assist corporations, institutions, and individuals across statutory compliance, corporate governance, and contentious legal matters with diligence and integrity.
              </p>
            </ScrollAnimation>

            <ScrollAnimation delay={280}>
              <p className="mt-4 leading-relaxed text-muted-foreground text-justify">
                Founded by dynamic legal professionals, we bring modern agility, fresh perspectives, and deep adaptability to corporate advisory and dispute resolution. Our practice is built on versatility, bringing together seasoned advocates who combine tactical trial experience with proactive risk management. Above all, Akros Legal operates with total fidelity to professional ethics, upholding the highest standards of decorum, independence, and legal mastery across every forum we represent.
              </p>
            </ScrollAnimation>

            <ScrollAnimation delay={340}>
              <div className="mt-8 p-6 rounded-2xl bg-gold/8 border border-gold/25 luxury-panel shadow-md">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-gold/15 text-gold shrink-0">
                    <Scale className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-foreground">OUR VISION</h4>
                    <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed text-justify">
                      True to our name, our vision is to reach the pinnacle of legal service—delivering partner-led agility, airtight contractual strategy, and resolute courtroom advocacy. We strive to be the trusted legal architects behind our clients&apos; most critical commercial and personal legal mandates.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation delay={400}>
              <Magnetic className="mt-8">
                <Button
                  asChild
                  className="group h-13 rounded-xl bg-gradient-to-r from-gold to-gold-dark px-7 text-white shadow-lg transition-all duration-300 hover:shadow-xl font-serif"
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
                    "px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium text-xs sm:text-base transition-all duration-300 flex items-center gap-2 font-serif",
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
                    "px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium text-xs sm:text-base transition-all duration-300 flex items-center gap-2 font-serif",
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 min-h-[520px]"
          >
            {activeTab === "sectors"
              ? sectors.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="luxury-panel card-hover group h-full min-h-[240px] rounded-[1.8rem] p-6 border border-border/70 hover:border-gold/50 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="mb-5 w-fit rounded-2xl bg-gold/10 p-3.5 transition-colors group-hover:bg-gold/20 text-gold">
                        <item.icon className="h-6 w-6" />
                      </div>
                      <h4 className="mb-2 text-lg font-bold text-foreground font-serif">{item.title}</h4>
                      <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-border/40 flex items-center text-xs font-semibold text-gold font-serif">
                      <span>Sector Practice</span>
                      <CheckCircle2 className="ml-auto h-4 w-4 text-gold/60" />
                    </div>
                  </motion.div>
                ))
              : corporateOutlookItems.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="luxury-panel card-hover group h-full min-h-[240px] rounded-[1.8rem] p-6 border border-border/70 hover:border-gold/50 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="mb-5 w-fit rounded-2xl bg-gold/10 p-3.5 transition-colors group-hover:bg-gold/20 text-gold">
                        <item.icon className="h-6 w-6" />
                      </div>
                      <h4 className="mb-2 text-lg font-bold text-foreground font-serif">{item.title}</h4>
                      <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-border/40 flex items-center text-xs font-semibold text-gold font-serif">
                      <span>Commercial Advisory</span>
                      <CheckCircle2 className="ml-auto h-4 w-4 text-gold/60" />
                    </div>
                  </motion.div>
                ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
