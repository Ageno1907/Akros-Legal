"use client"

import Link from "next/link"
import Image from "next/image"
import { MapPin, Phone, Mail, Clock, ArrowUpRight, Shield, Globe } from "lucide-react"

const practiceLinks = [
  { name: "Constitutional & Writs", slug: "constitutional-appellate-writs" },
  { name: "Civil & Property Disputes", slug: "civil-litigation-recovery" },
  { name: "Criminal & White Collar", slug: "criminal-law-bails-trial-strategy" },
  { name: "Insolvency & IBC", slug: "bankruptcy-insolvency" },
  { name: "Dispute Resolution & Arbitration", slug: "dispute-resolution" },
  { name: "RERA, DRT & Tribunals", slug: "regulatory-boards-specialized-tribunals" },
]

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Practice Areas", href: "/expertise" },
  { name: "Career", href: "/career" },
  { name: "Blogs & Insights", href: "/blogs" },
  { name: "Contact Us", href: "/contact" },
]

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#f7f5f0] via-[#efebe2] to-[#e8e2d4] border-t border-[#e2dcd0] text-[#1c1a17]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main 5-Column Footer Grid */}
        <div className="py-16 sm:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 font-serif">
          {/* Column 1: Brand & Office Hours */}
          <div className="lg:col-span-1 space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src="/main-logo.png"
                alt="Akros Legal Emblem"
                width={160}
                height={60}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-xs sm:text-sm text-[#5c564d] leading-relaxed">
              Navigating Complexity with Strategic Precision. Premier legal counsel providing expert courtroom advocacy and boardroom advisory across India.
            </p>
            <div className="flex items-center gap-3 text-xs text-[#1c1a17] bg-white/80 rounded-xl px-3.5 py-2.5 border border-[#e2dcd0] shadow-xs">
              <Clock className="h-4 w-4 text-[#a37b3e] shrink-0" />
              <span>Mon - Sat | 10:00 AM - 7:00 PM</span>
            </div>
          </div>

          {/* Column 2: Regional Office - Delhi NCR (Noida) */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-[#1c1a17] uppercase tracking-wider flex items-center gap-2 pb-1 border-b border-[#a37b3e]/30">
              <MapPin className="h-4 w-4 text-[#a37b3e]" />
              <span>Delhi NCR (Noida)</span>
            </h4>
            <div className="text-xs leading-relaxed text-[#5c564d] space-y-2">
              <p className="font-semibold text-[#1c1a17]">Main Office:</p>
              <p>A-23, Fourth Floor, Sector 16, Gautam Buddha Nagar, Noida, Uttar Pradesh</p>
              <a
                href="https://maps.google/?q=A-23%20Fourth%20Floor%20Sector%2016%20Gautam%20Buddha%20Nagar%20Noida"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#a37b3e] font-semibold hover:underline pt-1"
              >
                <span>Google Maps Directions</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Column 3: Regional Offices - Ranchi & Patna */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-[#1c1a17] uppercase tracking-wider flex items-center gap-2 pb-1 border-b border-[#a37b3e]/30">
              <MapPin className="h-4 w-4 text-[#a37b3e]" />
              <span>Ranchi & Patna</span>
            </h4>
            <div className="text-xs leading-relaxed text-[#5c564d] space-y-3">
              <div>
                <p className="font-semibold text-[#1c1a17]">Ranchi Office:</p>
                <p>Flat No 302, Plam View Apt, Shukla Colony, Hinoo, Ranchi - 834002</p>
              </div>
              <div className="pt-1 border-t border-border/40">
                <p className="font-semibold text-[#1c1a17]">Patna Office:</p>
                <p>Kailash Plaza, Govind Mitra Road, Patna - 800004</p>
              </div>
            </div>
          </div>

          {/* Column 4: Key Practice Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-[#1c1a17] uppercase tracking-wider flex items-center gap-2 pb-1 border-b border-[#a37b3e]/30">
              <Shield className="h-4 w-4 text-[#a37b3e]" />
              <span>Practice Domains</span>
            </h4>
            <ul className="space-y-2 text-xs">
              {practiceLinks.map((link) => (
                <li key={link.slug}>
                  <Link
                    href={`/expertise/${link.slug}`}
                    className="group flex items-center gap-2 text-[#5c564d] hover:text-[#a37b3e] transition-colors"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#a37b3e]/50 group-hover:bg-[#a37b3e] transition-colors" />
                    <span className="line-clamp-1">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Hotline & Pan-India Alliances */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-[#1c1a17] uppercase tracking-wider flex items-center gap-2 pb-1 border-b border-[#a37b3e]/30">
              <Phone className="h-4 w-4 text-[#a37b3e]" />
              <span>Direct Scheduling</span>
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-2.5 text-[#5c564d]">
                <Phone className="h-3.5 w-3.5 text-[#a37b3e] shrink-0" />
                <div className="space-x-1.5 font-medium">
                  <a href="tel:8588061334" className="text-[#1c1a17] hover:text-[#a37b3e] transition-colors">
                    8588061334
                  </a>
                  <span>•</span>
                  <a href="tel:9875596089" className="text-[#1c1a17] hover:text-[#a37b3e] transition-colors">
                    9875596089
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-[#5c564d]">
                <Mail className="h-3.5 w-3.5 text-[#a37b3e] shrink-0" />
                <a href="mailto:akroslegal@gmail.com" className="text-[#1c1a17] hover:text-[#a37b3e] transition-colors">
                  akroslegal@gmail.com
                </a>
              </div>

              <div className="pt-2 border-t border-border/40 text-[0.72rem] text-[#5c564d] leading-relaxed flex items-start gap-2">
                <Globe className="h-3.5 w-3.5 text-[#a37b3e] shrink-0 mt-0.5" />
                <span>Pan-India alliances across Kolkata, Lucknow, Allahabad, Bangalore, Chandigarh, Chennai, Mumbai.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#a37b3e]/40 to-transparent" />

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-serif text-xs text-[#5c564d]">
          <p>© {new Date().getFullYear()} Akros Legal. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-[#a37b3e] transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/privacy" className="hover:text-[#a37b3e] transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
