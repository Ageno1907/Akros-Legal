import type { Metadata } from "next"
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
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { ScrollAnimation } from "@/components/scroll-animation"

export const metadata: Metadata = {
  title: "Practice Areas | Akros Legal - The Pinnacle of Legal Solutions",
  description:
    "Explore our specialized practice areas. Akros Legal provides expert legal representation in civil litigation, criminal defense, corporate governance, arbitration, and statutory compliance.",
}

const practiceAreas = [
  {
    icon: Landmark,
    name: "Constitutional & Appellate Writs",
    slug: "constitutional-appellate-writs",
    description: "Special Leave Petitions (SLPs), constitutional references, writ petitions, and statutory appeals before Supreme Court & High Courts.",
  },
  {
    icon: Briefcase,
    name: "Civil Litigation & Property Disputes",
    slug: "civil-litigation-recovery",
    description: "Civil Procedure Code (CPC) suits, property partition, specific performance, Order XXXVII summary suits, and decree enforcement.",
  },
  {
    icon: Shield,
    name: "Criminal Law, Bails & Trial Strategy",
    slug: "criminal-law-bails-trial-strategy",
    description: "Anticipatory/regular bails, quashing FIRs/complaints (BNSS), trial court representation, and criminal appeals.",
  },
  {
    icon: Shield,
    name: "White-Collar Defense",
    slug: "white-collar-defense",
    description: "Defense in corporate fraud, money laundering (PMLA), breach of trust, and regulatory criminal proceedings by ED, EOW, and CBI.",
  },
  {
    icon: Briefcase,
    name: "Commercial Litigation",
    slug: "commercial-litigation",
    description: "Commercial money suits, Order XXXVII CPC summary proceedings, Sec 138 NI Act cheque bounce, and execution of decrees.",
  },
  {
    icon: Landmark,
    name: "Banking, NBFCs & Asset Recovery (Empanelled Practice)",
    slug: "banking-nbfcs-asset-recovery",
    description: "Empanelled counsel for major financial institutions including Kotak Mahindra Bank, Bank of Baroda, and PNB handling SARFAESI and DRT litigation.",
  },
  {
    icon: Scale,
    name: "Dispute Resolution & Arbitration",
    slug: "dispute-resolution",
    description: "Domestic & international commercial arbitrations, court appointment of arbitrators, and Section 34/36 enforcement and challenge proceedings.",
  },
  {
    icon: Landmark,
    name: "Insolvency & Bankruptcy (IBC) - Corporate Restructuring",
    slug: "bankruptcy-insolvency",
    description: "NCLT and NCLAT representation for corporate debtors, financial & operational creditors under the Insolvency & Bankruptcy Code.",
  },
  {
    icon: Users,
    name: "Service Matters & Public Employment Litigation",
    slug: "service-matters-public-employment",
    description: "Central Administrative Tribunal (CAT) & High Court litigation in service disputes, promotion denials, suspensions, and pension claims.",
  },
  {
    icon: Users,
    name: "Employment, Labour & Industrial Relations",
    slug: "employment-labour-industrial-relations",
    description: "POSH framework compliance, workforce restructurings, employment contracts, and labor tribunal litigation.",
  },
  {
    icon: TreePine,
    name: "Environmental Law & NGT Practice",
    slug: "environmental-infrastructure-law",
    description: "National Green Tribunal (NGT) & High Court representation in environmental clearances, pollution control, and forest compliance.",
  },
  {
    icon: Heart,
    name: "Matrimonial & Family Law",
    slug: "matrimonial-family-law",
    description: "Divorce suits, child custody, alimony, maintenance, and domestic violence litigation before Family Courts and High Courts.",
  },
  {
    icon: FileShield,
    name: "Consumer Protection & Product Liability",
    slug: "consumer-protection-product-liability",
    description: "District, State (SCDRC), and National (NCDRC) Consumer Commission representation in product defect and service deficiency claims.",
  },
  {
    icon: Briefcase,
    name: "MSME Litigation & Payment Recovery (MSEFC)",
    slug: "msme-litigation-payment-recovery",
    description: "Facilitation Council (MSEFC) representation for Micro, Small, and Medium Enterprises to secure mandatory interest under MSMED Act.",
  },
  {
    icon: Building2,
    name: "Regulatory Boards & Specialized Tribunals (RERA, DRT)",
    slug: "regulatory-boards-specialized-tribunals",
    description: "Debt Recovery Tribunals (DRT/DRAT), Real Estate Regulatory Authority (RERA/REAT), and specialized statutory boards.",
  },
  {
    icon: Building2,
    name: "Contract Architecture & Business Entity Structuring",
    slug: "contract-architecture-business-structuring",
    description: "Drafting, vetting, and negotiation of commercial contracts, joint ventures, shareholder agreements, and entity incorporation.",
  },
  {
    icon: Lightbulb,
    name: "Intellectual Property & Technology",
    slug: "intellectual-property-technology",
    description: "Registration, enforcement, and litigation of Trademarks, Copyrights, and Patents in digital and commercial ecosystems.",
  },
  {
    icon: Calculator,
    name: "Tax & Regulatory Compliance",
    slug: "tax-regulatory-compliance",
    description: "Direct & indirect tax advisory, dispute resolution, and appellate litigation before Tax Tribunals (ITAT/CESTAT) and High Courts.",
  },
  {
    icon: FileShield,
    name: "Insurance & Risk Management",
    slug: "insurance-risk-management",
    description: "Policy interpretation, coverage dispute litigation, D&O claims, and claim repudiation enforcement before Consumer Commissions & Arbitral Tribunals.",
  },
]

export default function ExpertisePage() {
  return (
    <>
      <main>
        <PageHero
          title="Practice Areas"
          subtitle="Delivering clarity and confidence in a regulated world"
          backgroundImage="/scales-of-justice-golden-elegant-marble-background.jpg"
        />

        <section className="section-shell py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollAnimation className="mb-12 text-center">
              <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
                Our comprehensive legal services span across twelve specialized practice areas, ensuring expert
                representation for all your legal needs. Each practice area is led by experienced advocates with deep
                domain expertise.
              </p>
            </ScrollAnimation>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {practiceAreas.map((area, index) => (
                <ScrollAnimation key={area.slug} delay={index * 70}>
                  <Link
                    href={`/expertise/${area.slug}`}
                    className="luxury-panel card-hover group block rounded-[1.5rem] p-6 transition-all duration-300 hover:border-gold/30"
                  >
                    <area.icon className="mb-4 h-10 w-10 text-gold transition-transform group-hover:scale-110" />
                    <h3 className="mb-3 font-serif text-xl font-bold text-foreground transition-colors group-hover:text-gold">
                      {area.name}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{area.description}</p>
                    <div className="flex items-center text-sm font-medium text-gold">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
