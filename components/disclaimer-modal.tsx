"use client"

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Scale } from "lucide-react"
import { cn } from "@/lib/utils"

interface DisclaimerModalProps {
  onAgree: () => void
}

export function DisclaimerModal({ onAgree }: DisclaimerModalProps) {
  const [isChecked, setIsChecked] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted || isClosing) return

    // Pause Lenis smooth scroll while disclaimer is active
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis
    lenis?.stop()

    // Calculate scrollbar width to prevent layout jump on body scrollbar removal
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    const prevOverflow = document.body.style.overflow
    const prevPaddingRight = document.body.style.paddingRight
    const prevTouchAction = document.body.style.touchAction

    document.body.style.overflow = "hidden"
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }
    document.body.style.touchAction = "none"

    return () => {
      document.body.style.overflow = prevOverflow
      document.body.style.paddingRight = prevPaddingRight
      document.body.style.touchAction = prevTouchAction
      // Resume Lenis smooth scroll on unmount
      const currentLenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis
      currentLenis?.start()
    }
  }, [mounted, isClosing])

  const handleAgree = () => {
    setIsClosing(true)
    // Resume Lenis smooth scroll
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis
    lenis?.start()

    setTimeout(onAgree, 350)
  }

  if (!mounted) return null

  const modalContent = (
    <div
      className={cn(
        "fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 md:p-8 overscroll-none",
        isClosing ? "animate-fade-out" : "animate-fade-in",
      )}
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
    >
      {/* Viewport-filling backdrop overlay with dark tint and blur */}
      <div
        className="fixed inset-0 bg-charcoal/70 backdrop-blur-md transition-opacity"
        onTouchMove={(e) => e.preventDefault()}
      />

      {/* Decorative ambient background accent */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-gold/5 via-transparent to-gold-dark/5 opacity-50" />

      {/* Modal Card - Always centered relative to viewport */}
      <div
        className={cn(
          "relative w-full max-w-2xl bg-card rounded-2xl shadow-2xl overflow-hidden my-auto",
          "border border-border/60 z-10 flex flex-col max-h-[85dvh]",
          isClosing ? "animate-scale-out" : "animate-scale-in",
        )}
      >
        {/* Decorative top gradient */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gold-light via-gold to-gold-dark z-20" />

        {/* Header */}
        <div className="px-6 sm:px-8 pt-8 pb-6 border-b border-border/50 bg-gradient-to-b from-ivory/60 to-card">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-gold-light/20 to-gold/10 border border-gold/25 shrink-0">
              <Scale className="h-7 w-7 text-gold" />
            </div>
            <div>
              <h1
                id="disclaimer-title"
                className="font-serif text-2xl sm:text-3xl font-bold text-foreground tracking-tight"
              >
                Disclaimer
              </h1>
              <p className="text-muted-foreground text-xs sm:text-sm mt-1">
                Please read and acknowledge before proceeding
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="px-6 sm:px-8 py-6 max-h-[45dvh] overflow-y-auto overscroll-contain">
          <div className="space-y-5 text-foreground/85 text-sm sm:text-[15px] leading-relaxed">
            <p>
              Current rules of the Bar Council of India impose restrictions on maintaining a web page and do not permit
              lawyers to provide information concerning their areas of practice. Akros Legal Law Offices India is,
              therefore, constrained from providing any further information on this web page.
            </p>

            <p>
              The rules of the Bar Council of India prohibit law firms from soliciting work or advertising in any
              manner. By clicking on &apos;I AGREE&apos;, the user acknowledges that:
            </p>

            <ul className="space-y-4 ml-1">
              {[
                "The user wishes to gain more information about Akros Legal Law Offices India, its practice areas and its attorneys, for his/her own information and use",
                "The information is made available/provided to the user only on his/her specific request and any information obtained or material downloaded from this website is completely at the user's volition and any transmission, receipt or use of this site is not intended to, and will not, create any lawyer-client relationship",
                "None of the information contained on the website is in the nature of a legal opinion or otherwise amounts to any legal advice.",
                "Akros Legal Law Offices India, is not liable for any consequence of any action taken by the user relying on material/information provided under this website. In cases where the user has any legal issues, he/she in all cases must seek independent legal advice.",
              ].map((item, index) => (
                <li key={index} className="flex gap-3">
                  <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gold/10 flex items-center justify-center mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-8 py-6 bg-gradient-to-t from-ivory/60 to-card border-t border-border/50 mt-auto">
          <div className="flex items-start gap-3 mb-5">
            <Checkbox
              id="disclaimer-checkbox"
              checked={isChecked}
              onCheckedChange={(checked) => setIsChecked(checked === true)}
              className="mt-0.5 h-5 w-5 rounded border-2 border-gold/50 data-[state=checked]:bg-gold data-[state=checked]:border-gold data-[state=checked]:text-white transition-all duration-200"
            />
            <label
              htmlFor="disclaimer-checkbox"
              className="text-xs sm:text-sm text-foreground cursor-pointer select-none leading-relaxed"
            >
              I have read and understood the above disclaimer. I agree to the terms and wish to proceed.
            </label>
          </div>

          <Button
            onClick={handleAgree}
            disabled={!isChecked}
            className={cn(
              "w-full h-12 text-sm sm:text-base font-semibold rounded-xl transition-all duration-300",
              "bg-gradient-to-r from-gold to-gold-dark text-white",
              "hover:from-gold-dark hover:to-gold shadow-lg hover:shadow-xl",
              "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-lg",
              "disabled:from-muted disabled:to-muted disabled:text-muted-foreground",
            )}
            size="lg"
          >
            I AGREE & PROCEED
          </Button>
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}
