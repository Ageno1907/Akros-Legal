"use client"

import type React from "react"
import { useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { Magnetic } from "@/components/animations/magnetic"
import { RevealBlock } from "@/components/animations/reveal-block"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const subjects = ["General Inquiry", "Consultation Request", "Careers", "Media"]

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [honeypot, setHoneypot] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (honeypot) {
      setIsSubmitted(true)
      return
    }

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <RevealBlock className="h-full" direction="left">
        <div className="luxury-panel flex h-full flex-col items-center justify-center rounded-[1.75rem] p-12 text-center">
          <CheckCircle2 className="mb-6 h-16 w-16 text-primary" />
          <h3 className="mb-4 font-serif text-2xl font-bold text-foreground">Message Sent Successfully</h3>
          <p className="mb-6 text-muted-foreground">
            Thank you for contacting Akros Legal. We have received your message and will respond within 24 to 48
            business hours.
          </p>
          <Button
            onClick={() => setIsSubmitted(false)}
            variant="outline"
            className="border-primary/50 text-foreground hover:bg-primary/10"
          >
            Send Another Message
          </Button>
        </div>
      </RevealBlock>
    )
  }

  return (
    <RevealBlock className="h-full" direction="left" delay={0.12}>
      <div className="luxury-panel h-full rounded-[1.75rem] p-8 md:p-10">
        <span className="text-primary text-sm font-semibold tracking-[0.28em] uppercase">Confidential Inquiry</span>
        <RevealHeading as="h3" className="mt-4 font-serif text-2xl font-bold text-foreground md:text-3xl">
          Send Us a Message
        </RevealHeading>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Share a concise overview of your matter and our team will respond with the most appropriate next step.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <input
            type="text"
            name="website"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div>
            <Label htmlFor="name" className="text-foreground">
              Full Name *
            </Label>
            <Input
              id="name"
              required
              placeholder="Enter your full name"
              className="mt-2 bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <div>
            <Label htmlFor="email" className="text-foreground">
              Email Address *
            </Label>
            <Input
              id="email"
              type="email"
              required
              placeholder="your.email@example.com"
              className="mt-2 bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <div>
            <Label htmlFor="subject" className="text-foreground">
              Subject *
            </Label>
            <Select required>
              <SelectTrigger id="subject" className="mt-2 bg-input border-border text-foreground">
                <SelectValue placeholder="Select a subject" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {subjects.map((subject) => (
                  <SelectItem key={subject} value={subject}>
                    {subject}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="message" className="text-foreground">
              Message *
            </Label>
            <Textarea
              id="message"
              required
              placeholder="Please describe how we can help you..."
              className="mt-2 bg-input border-border text-foreground placeholder:text-muted-foreground"
              rows={5}
            />
          </div>

          <Magnetic className="w-full">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              size="lg"
            >
              {isSubmitting ? "Sending Message..." : "Send Message"}
            </Button>
          </Magnetic>

          <p className="text-center text-sm text-muted-foreground">
            By submitting this form, you agree to our{" "}
            <a href="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </a>
          </p>
        </form>
      </div>
    </RevealBlock>
  )
}
