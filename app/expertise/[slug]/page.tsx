import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Briefcase, CheckCircle2 } from "lucide-react"
import { Magnetic } from "@/components/animations/magnetic"
import { ParallaxMedia } from "@/components/animations/parallax-media"
import { RevealBlock } from "@/components/animations/reveal-block"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ScrollAnimation } from "@/components/scroll-animation"
import { Button } from "@/components/ui/button"
import { practiceAreasData, type PracticeAreaSlug } from "@/lib/practice-areas-data"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return Object.keys(practiceAreasData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const data = practiceAreasData[slug as PracticeAreaSlug]

  if (!data) {
    return { title: "Practice Area Not Found | Akros Legal" }
  }

  return {
    title: `${data.title} | Akros Legal - Expert Legal Services`,
    description: `${data.tagline}. ${data.description.substring(0, 150)}...`,
  }
}

export default async function PracticeAreaPage({ params }: PageProps) {
  const { slug } = await params
  const data = practiceAreasData[slug as PracticeAreaSlug]

  if (!data) {
    notFound()
  }

  return (
    <>
      <Header />
      <main>
        <section className="section-shell relative flex min-h-[50vh] items-center justify-center overflow-hidden pt-24">
          <div className="absolute inset-0 -z-20 overflow-hidden">
            <ParallaxMedia className="h-full" innerClassName="h-[calc(100%+2rem)] -translate-y-4" travel={24}>
              <div className="relative h-full w-full">
                <Image src={data.heroImage} alt={data.title} fill className="object-cover" priority />
              </div>
            </ParallaxMedia>
          </div>
          <div className="absolute inset-0 -z-10 bg-background/82" />

          <div className="mx-auto max-w-4xl px-4 py-16 text-center">
            <RevealBlock>
              <Link href="/expertise" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gold hover:underline">
                <ArrowLeft className="h-4 w-4" />
                All Practice Areas
              </Link>
            </RevealBlock>
            <RevealHeading as="h1" className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                {data.title}
            </RevealHeading>
            <RevealBlock className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl" delay={0.14}>
              {data.tagline}
            </RevealBlock>
          </div>

          <div className="absolute bottom-0 left-1/2 h-1 w-24 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <ScrollAnimation>
                  <article className="luxury-panel rounded-[2rem] p-8 md:p-10">
                    <div className="space-y-6">
                      {data.description.split("\n\n").map((paragraph, index) => (
                        <p key={index} className="leading-relaxed text-foreground/90">
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    <div className="mt-12 rounded-[1.5rem] bg-ivory/55 p-8">
                      <h2 className="mb-6 font-serif text-2xl font-bold text-foreground">Representative Matters</h2>
                      <ul className="space-y-4">
                        {data.caseExamples.map((example, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <Briefcase className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold" />
                            <span className="text-foreground/90">{example}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-6 text-sm italic text-muted-foreground">
                        * Case details anonymized for client confidentiality
                      </p>
                    </div>
                  </article>
                </ScrollAnimation>
              </div>

              <div className="lg:col-span-1">
                <ScrollAnimation>
                  <div className="luxury-panel mb-8 rounded-[1.5rem] p-6">
                    <h2 className="mb-4 font-serif text-xl font-bold text-foreground">Our Services</h2>
                    <ul className="space-y-3">
                      {data.services.map((service, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-1 h-4 w-4 flex-shrink-0 text-gold" />
                          <span className="text-sm text-foreground/90">{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollAnimation>

                <ScrollAnimation delay={0.12}>
                  <div className="luxury-panel rounded-[1.5rem] bg-gradient-to-br from-gold/10 via-white/94 to-white/92 p-6">
                    <h3 className="mb-3 font-serif text-xl font-bold text-foreground">Request a Consultation</h3>
                    <p className="mb-6 text-sm text-muted-foreground">
                      Discuss your {data.title.toLowerCase()} matter with our expert legal team.
                    </p>
                    <Magnetic className="w-full">
                      <Button asChild className="group w-full bg-gradient-to-r from-gold to-gold-dark text-white hover:opacity-95">
                        <Link href="/contact">
                          Contact Us
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </Button>
                    </Magnetic>
                  </div>
                </ScrollAnimation>
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell bg-secondary/30 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollAnimation className="text-center">
              <h2 className="mb-8 font-serif text-2xl font-bold text-foreground">Explore Other Practice Areas</h2>
            </ScrollAnimation>
            <div className="flex flex-wrap justify-center gap-4">
              {Object.entries(practiceAreasData)
                .filter(([key]) => key !== slug)
                .slice(0, 6)
                .map(([key, area], index) => (
                  <ScrollAnimation key={key} delay={index * 0.05}>
                    <Link
                      href={`/expertise/${key}`}
                      className="rounded-full border border-border bg-white/80 px-4 py-2 text-sm text-foreground transition-colors hover:border-gold/40 hover:text-gold"
                    >
                      {area.title}
                    </Link>
                  </ScrollAnimation>
                ))}
            </div>
            <ScrollAnimation delay={0.12} className="mt-6 text-center">
              <Link href="/expertise" className="text-sm font-medium text-gold hover:underline">
                View All Practice Areas
              </Link>
            </ScrollAnimation>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
