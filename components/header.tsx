"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { motionTokens } from "@/lib/motion"
import { Magnetic } from "@/components/animations/magnetic"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const practiceAreas = [
  { name: "Civil Litigation & Recovery", slug: "civil-litigation-recovery" },
  { name: "White-Collar Crime & Criminal Defense", slug: "white-collar-crime-criminal-defense" },
  { name: "Agreements & Corporate Governance", slug: "agreements-corporate-governance" },
  { name: "Bankruptcy & Insolvency", slug: "bankruptcy-insolvency" },
  { name: "Real Estate & Property Law", slug: "real-estate-property-law" },
  { name: "Dispute Resolution - Litigation, Arbitration & ADR", slug: "dispute-resolution" },
  { name: "Intellectual Property & Technology", slug: "intellectual-property-technology" },
  { name: "Employment, Labour & Industrial Relations", slug: "employment-labour-industrial-relations" },
  { name: "Tax & Regulatory Compliance", slug: "tax-regulatory-compliance" },
  { name: "Insurance & Risk Management", slug: "insurance-risk-management" },
  { name: "Environmental & Infrastructure Law", slug: "environmental-infrastructure-law" },
  { name: "Matrimonial & Family Law", slug: "matrimonial-family-law" },
]

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Career", href: "/career" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact Us", href: "/contact" },
]

function DesktopNavLink({
  href,
  label,
  active,
}: {
  href: string
  label: string
  active: boolean
}) {
  return (
    <Link
      href={href}
      className={cn(
        "relative flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
        active ? "text-foreground" : "text-foreground/70 hover:text-foreground",
      )}
    >
      {active ? (
        <motion.span
          layoutId="desktop-nav-indicator"
          className="absolute inset-0 rounded-full bg-white/85 shadow-[0_18px_30px_-24px_rgba(37,31,20,0.38)]"
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
        />
      ) : null}
      <span className="relative z-10 premium-link">{label}</span>
    </Link>
  )
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobileExpertiseOpen, setIsMobileExpertiseOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
    setIsMobileExpertiseOpen(false)
  }, [pathname])

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div
          className={cn(
            "transition-all duration-500",
            isScrolled
              ? "glass-navbar rounded-[1.75rem] border border-white/75 px-4 shadow-[0_32px_60px_-42px_rgba(37,31,20,0.35)]"
              : "rounded-[1.75rem] border border-transparent bg-white/0 px-2",
          )}
        >
          <div className="flex h-18 items-center justify-between gap-4 lg:h-20">
            <Magnetic className="flex-shrink-0">
              <Link href="/" className="flex items-center rounded-full px-2 py-1 transition-transform duration-300">
                <Image
                  src="/images/screenshot-2026-01-09-171359-removebg-preview.png"
                  alt="Akros Legal Logo"
                  width={160}
                  height={70}
                  className="h-14 w-auto lg:h-16"
                  priority
                />
              </Link>
            </Magnetic>

            <nav className="hidden items-center gap-1 lg:flex">
              <DesktopNavLink href="/" label="Home" active={pathname === "/"} />

              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <button
                    className={cn(
                      "relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                      pathname.startsWith("/expertise")
                        ? "text-foreground"
                        : "text-foreground/70 hover:text-foreground",
                    )}
                  >
                    {pathname.startsWith("/expertise") ? (
                      <motion.span
                        layoutId="desktop-nav-indicator"
                        className="absolute inset-0 rounded-full bg-white/85 shadow-[0_18px_30px_-24px_rgba(37,31,20,0.38)]"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      />
                    ) : null}
                    <span className="relative z-10 premium-link">Expertise</span>
                    <ChevronDown className="relative z-10 h-4 w-4 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  sideOffset={12}
                  className="luxury-panel w-[21rem] rounded-[1.5rem] border-white/70 bg-white/90 p-3 backdrop-blur-2xl"
                >
                  <DropdownMenuItem asChild>
                    <Link
                      href="/expertise"
                      className="rounded-xl px-3 py-3 font-medium text-gold transition-colors hover:bg-gold/6"
                    >
                      All Practice Areas
                    </Link>
                  </DropdownMenuItem>
                  <div className="my-2 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                  <div className="max-h-[400px] overflow-y-auto pr-1">
                    {practiceAreas.map((area) => (
                      <DropdownMenuItem key={area.slug} asChild>
                        <Link
                          href={`/expertise/${area.slug}`}
                          className="rounded-xl px-3 py-3 text-foreground/78 transition-colors hover:bg-gold/5 hover:text-foreground"
                        >
                          {area.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              {navLinks.slice(1).map((link) => (
                <DesktopNavLink
                  key={link.href}
                  href={link.href}
                  label={link.name}
                  active={pathname === link.href}
                />
              ))}
            </nav>

            <Button
              variant="ghost"
              size="icon"
              className="rounded-full text-foreground hover:bg-gold/10 lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <div className="relative h-6 w-6">
                <Menu
                  className={cn(
                    "absolute inset-0 h-6 w-6 transition-all duration-300",
                    isMobileMenuOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100",
                  )}
                />
                <X
                  className={cn(
                    "absolute inset-0 h-6 w-6 transition-all duration-300",
                    isMobileMenuOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0",
                  )}
                />
              </div>
            </Button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isMobileMenuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -16, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
              transition={{
                duration: motionTokens.durations.base,
                ease: motionTokens.easings.editorial,
              }}
              className="mt-3 overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/92 shadow-[0_24px_48px_-30px_rgba(37,31,20,0.28)] backdrop-blur-2xl lg:hidden"
            >
              <nav className="max-h-[calc(100vh-9rem)] space-y-1 overflow-y-auto p-4">
                <Link
                  href="/"
                  className={cn(
                    "block rounded-2xl px-4 py-3 text-base font-medium transition-all duration-300",
                    pathname === "/"
                      ? "bg-gold/10 text-gold"
                      : "text-foreground/82 hover:bg-gold/6 hover:text-foreground",
                  )}
                >
                  Home
                </Link>

                <div>
                  <button
                    onClick={() => setIsMobileExpertiseOpen(!isMobileExpertiseOpen)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-all duration-300",
                      pathname.startsWith("/expertise")
                        ? "bg-gold/10 text-gold"
                        : "text-foreground/82 hover:bg-gold/6 hover:text-foreground",
                    )}
                  >
                    Expertise
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 transition-transform duration-300",
                        isMobileExpertiseOpen && "rotate-180",
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      "overflow-hidden transition-all duration-500",
                      isMobileExpertiseOpen ? "max-h-[720px] opacity-100" : "max-h-0 opacity-0",
                    )}
                  >
                    <div className="space-y-1 pt-2 pl-3">
                      <Link
                        href="/expertise"
                        className="block rounded-xl px-4 py-2.5 text-sm font-medium text-gold hover:bg-gold/5"
                      >
                        All Practice Areas
                      </Link>
                      {practiceAreas.map((area) => (
                        <Link
                          key={area.slug}
                          href={`/expertise/${area.slug}`}
                          className="block rounded-xl px-4 py-2.5 text-sm text-foreground/78 hover:bg-gold/5 hover:text-foreground"
                        >
                          {area.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {navLinks.slice(1).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "block rounded-2xl px-4 py-3 text-base font-medium transition-all duration-300",
                      pathname === link.href
                        ? "bg-gold/10 text-gold"
                        : "text-foreground/82 hover:bg-gold/6 hover:text-foreground",
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  )
}
