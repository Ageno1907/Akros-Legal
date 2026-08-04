"use client"

import { CTASection } from "@/components/cta-section"

export function AboutCTA() {
  return (
    <CTASection
      tagline="Get Started"
      title="Partner with Legal Excellence"
      description="Whether you're facing complex litigation, need strategic corporate advice, or require expert representation, our team is ready to help."
      primaryButtonText="Schedule a Consultation"
      primaryButtonHref="/contact"
      secondaryButtonText="View Our Services"
      secondaryButtonHref="/expertise"
    />
  )
}
