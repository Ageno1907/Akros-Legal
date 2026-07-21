import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { AboutIntro } from "@/components/about/about-intro"
import { FoundersShowcase } from "@/components/home/founders-showcase"
import { AboutValues } from "@/components/about/about-values"
import { AboutTeam } from "@/components/about/about-team"
import { AboutCTA } from "@/components/about/about-cta"

export const metadata: Metadata = {
  title: "About Us | Akros Legal - Apex Legal Strategists",
  description:
    "Learn about Akros Legal Law Offices India - our philosophy, founder testimonies, sector insights, and our commitment to strategic precision in legal advocacy.",
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="About Akros Legal"
          subtitle="AKROS: Apex Legal Strategists"
          backgroundImage="/elegant-modern-courthouse-interior-light-marble-co.jpg"
        />
        <AboutIntro />
        <FoundersShowcase />
        <AboutValues />
        <AboutTeam />
        <AboutCTA />
      </main>
      <Footer />
    </>
  )
}
