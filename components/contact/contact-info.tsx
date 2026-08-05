"use client"

import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react"
import { Magnetic } from "@/components/animations/magnetic"
import { RevealBlock } from "@/components/animations/reveal-block"
import { RevealHeading } from "@/components/animations/reveal-heading"

const contactCards = [
  {
    title: "Office Addresses",
    icon: MapPin,
    description: "Client meetings are hosted by appointment across our office locations.",
    lines: [
      { label: "DELHI: A-23, Fourth Floor, Sector 16, Gautam Buddha Nagar, Noida", href: null },
      { label: "RANCHI: Flat No 302, Plam View Apartment, Shukla Colony, Hinoo, Ranchi - 834002", href: null },
      { label: "PATNA: Kailash Plaza, Govind Mitra Road, Patna - 800004", href: null },
    ],
  },
  {
    title: "Pan-India Capability",
    icon: MapPin,
    description: "Structured resources for multi-jurisdictional matters with alliances across Kolkata, Lucknow, Allahabad, Bangalore, Chandigarh, Chennai, Mumbai, Patna, Ranchi and Jharkhand.",
    lines: [
      { label: "Associates & Alliances in major Indian legal centers", href: null },
    ],
  },
  {
    title: "Phone Numbers",
    icon: Phone,
    description: "Speak directly with our team for urgent scheduling or new matters.",
    lines: [
      { label: "8588061334", href: "tel:8588061334" },
      { label: "9875596089", href: "tel:9875596089" },
    ],
  },
  {
    title: "Email & Hours",
    icon: Mail,
    description: "Share your inquiry securely. Office Hours: Monday – Saturday | 10:00 AM – 7:00 PM",
    lines: [
      { label: "akroslegal@gmail.com", href: "mailto:akroslegal@gmail.com" },
      { label: "Monday – Saturday | 10:00 AM – 7:00 PM", href: null },
    ],
  },
]

export function ContactInfo() {
  return (
    <div className="space-y-8">
      <RevealBlock>
        <span className="text-primary text-sm font-semibold tracking-[0.28em] uppercase">Contact Information</span>
        <RevealHeading
          as="h2"
          className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl"
        >
          Let&apos;s Discuss Your Legal Needs
        </RevealHeading>
        <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
          Whether you are seeking strategic legal counsel, evaluating a dispute, or planning a confidential
          consultation, our team is ready to guide the next step with clarity and discretion.
        </p>
      </RevealBlock>

      <div className="space-y-4">
        {contactCards.map((card, index) => (
          <RevealBlock key={card.title} delay={0.08 + index * 0.06}>
            <div className="luxury-panel card-hover rounded-[1.5rem] p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="gold-ring flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-white/90">
                  <card.icon className="h-5 w-5 text-gold" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-xl font-semibold text-foreground">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.description}</p>
                  <div className="mt-4 space-y-1.5">
                    {card.lines.map((line) =>
                      line.href ? (
                        <a
                          key={line.label}
                          href={line.href}
                          className="premium-link block w-fit text-foreground transition-colors hover:text-gold"
                        >
                          {line.label}
                        </a>
                      ) : (
                        <p key={line.label} className="text-foreground/88">
                          {line.label}
                        </p>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        ))}
      </div>

      <RevealBlock delay={0.32}>
        <div className="luxury-panel overflow-hidden rounded-[1.75rem] border border-[#e5dfd3] bg-[#f7f5ed] shadow-md">
          <div className="relative h-[260px] sm:h-[300px] w-full overflow-hidden">
            <iframe
              title="Akros Legal Noida Office Location"
              src="https://maps.google.com/maps?q=Sector%2016%20Noida%20A-23&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full transition-all duration-300"
            />
          </div>

          <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between bg-[#f7f5ed]">
            <div>
              <p className="font-serif text-lg font-semibold text-[#1c1a17]">Noida Office</p>
              <p className="mt-1 text-sm text-muted-foreground">
                A-23, Fourth Floor, Sector 16, Gautam Buddha Nagar, Noida
              </p>
            </div>
            <Magnetic className="w-full sm:w-auto">
              <a
                href="https://maps.google.com/?q=A-23%20Fourth%20Floor%20Sector%2016%20Gautam%20Buddha%20Nagar%20Noida"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#a37b3e]/40 bg-[#a37b3e] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#8e682e] sm:w-auto"
              >
                View Directions
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>
          </div>
        </div>
      </RevealBlock>
    </div>
  )
}
