"use client"

import { CTASection } from "@/components/cta-section"

export function HomeCTA() {
  return (
    <CTASection
      tagline="Get Started"
      title="Ready to Discuss Your Legal Needs?"
      description="Our team of experienced legal professionals is ready to provide strategic counsel and vigorous representation for your legal matters."
      primaryButtonText="Request a Consultation"
      primaryButtonHref="/contact"
      secondaryButtonText="Explore Our Services"
      secondaryButtonHref="/expertise"
    />
  )
}
