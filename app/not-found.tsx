import Link from "next/link"
import { Magnetic } from "@/components/animations/magnetic"
import { RevealBlock } from "@/components/animations/reveal-block"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, Home } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="section-shell flex min-h-[70vh] items-center justify-center overflow-hidden pt-20">
        <div className="mx-auto max-w-xl px-4 text-center">
          <RevealBlock>
            <p className="text-primary text-sm font-semibold tracking-[0.32em] uppercase">404</p>
          </RevealBlock>
          <RevealHeading as="h1" className="mt-4 font-serif text-4xl font-bold text-foreground md:text-6xl">
            Page Not Found
          </RevealHeading>
          <RevealBlock className="mx-auto mt-5 max-w-lg text-muted-foreground" delay={0.12}>
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </RevealBlock>
          <RevealBlock className="mx-auto mt-8 h-px w-28 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" delay={0.2} />
          <RevealBlock className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row" delay={0.26}>
            <Magnetic>
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/">
                  <Home className="mr-2 h-4 w-4" />
                  Go to Homepage
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button
                asChild
                variant="outline"
                className="border-primary/50 text-foreground hover:bg-primary/10 bg-transparent"
              >
                <Link href="/contact">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Contact Us
                </Link>
              </Button>
            </Magnetic>
          </RevealBlock>
        </div>
      </main>
      <Footer />
    </>
  )
}
