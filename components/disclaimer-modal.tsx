"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Scale } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

interface DisclaimerModalProps {
  onAgree: () => void
}

export function DisclaimerModal({ onAgree }: DisclaimerModalProps) {
  const [isChecked, setIsChecked] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [mounted, setMounted] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const scrollYRef = useRef(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) {
      return
    }

    const lenis = (window as Window & { __lenis?: { stop?: () => void; start?: () => void } }).__lenis
    const html = document.documentElement
    const body = document.body
    const previousHtmlStyles = {
      overflow: html.style.overflow,
      overscrollBehavior: html.style.overscrollBehavior,
    }
    const previousBodyStyles = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      paddingRight: body.style.paddingRight,
      touchAction: body.style.touchAction,
    }

    scrollYRef.current = window.scrollY
    const scrollbarWidth = window.innerWidth - html.clientWidth

    lenis?.stop?.()

    html.style.overflow = "hidden"
    html.style.overscrollBehavior = "none"

    body.style.overflow = "hidden"
    body.style.position = "fixed"
    body.style.top = `-${scrollYRef.current}px`
    body.style.left = "0"
    body.style.right = "0"
    body.style.width = "100%"
    body.style.touchAction = "none"
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    dialogRef.current?.focus()

    return () => {
      html.style.overflow = previousHtmlStyles.overflow
      html.style.overscrollBehavior = previousHtmlStyles.overscrollBehavior

      body.style.overflow = previousBodyStyles.overflow
      body.style.position = previousBodyStyles.position
      body.style.top = previousBodyStyles.top
      body.style.left = previousBodyStyles.left
      body.style.right = previousBodyStyles.right
      body.style.width = previousBodyStyles.width
      body.style.paddingRight = previousBodyStyles.paddingRight
      body.style.touchAction = previousBodyStyles.touchAction

      window.scrollTo({ top: scrollYRef.current, left: 0, behavior: "auto" })
      lenis?.start?.()
    }
  }, [mounted])

  const handleAgree = () => {
    setIsClosing(true)
    setTimeout(onAgree, 350)
  }

  if (!mounted) {
    return null
  }

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[99999] grid min-h-[100dvh] place-items-center overflow-hidden overscroll-contain px-4 py-5 sm:px-6 sm:py-8",
        isClosing ? "animate-fade-out" : "animate-fade-in",
      )}
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
    >
      <div className="absolute inset-0 bg-charcoal/70 backdrop-blur-md" />
      <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-gold-dark/10 opacity-70" />

      <div
        ref={dialogRef}
        tabIndex={-1}
        className={cn(
          "relative z-10 flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-2xl",
          "max-h-[calc(100dvh-2.5rem)] sm:max-h-[calc(100dvh-4rem)]",
          isClosing ? "animate-scale-out" : "animate-scale-in",
        )}
      >
        <div className="absolute inset-x-0 top-0 z-20 h-1.5 bg-gradient-to-r from-gold-light via-gold to-gold-dark" />

        <div className="border-b border-border/50 bg-gradient-to-b from-ivory/70 to-card px-6 pt-8 pb-6 sm:px-8">
          <div className="flex items-center gap-4">
            <div className="shrink-0 rounded-xl border border-gold/25 bg-gradient-to-br from-gold-light/20 to-gold/10 p-3">
              <Scale className="h-7 w-7 text-gold" />
            </div>
            <div>
              <h1
                id="disclaimer-title"
                className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Disclaimer
              </h1>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                Please read and acknowledge before proceeding
              </p>
            </div>
          </div>
        </div>

        <div className="max-h-[48dvh] overflow-y-auto overscroll-contain px-6 py-6 touch-pan-y sm:px-8">
          <div className="space-y-4 text-sm text-justify leading-relaxed text-foreground/90 sm:text-[15px]">
            <p className="font-medium text-foreground">
              Akros Legal is a new-age Indian law firm that emphasizes clarity, reliability, efficiency, and a
              technology-forward approach. The firm provides legal representation and advisory services across a range
              of disputes, regulatory, and contentious matters. Its practice is driven by a structured and analytical
              approach to legal problem-solving, with a strong focus on preparation, strategy, and clarity of advice.
            </p>

            <p>
              In accordance with the rules prescribed by the Bar Council of India, advocates and law firms are not
              permitted to advertise or solicit work. This website is maintained by Akros Legal solely for the purpose
              of providing general information about the firm and its professional activities. Nothing contained herein
              should be construed as an advertisement, solicitation, or invitation to offer legal services.
            </p>

            <p>
              This website is accessed voluntarily by users seeking general information about the firm. For any further
              or specific information regarding Akros Legal, its practice, or its policies, you may contact the firm
              directly at{" "}
              <a
                href="mailto:office@akroslegal.com"
                className="font-semibold text-gold underline-offset-4 hover:underline"
              >
                office@akroslegal.com
              </a>
              .
            </p>

            <p className="border-t border-border/40 pt-2 text-xs italic text-muted-foreground">
              By proceeding further, the user acknowledges having read and understood this disclaimer.
            </p>
          </div>
        </div>

        <div className="mt-auto border-t border-border/50 bg-gradient-to-t from-ivory/70 to-card px-6 py-6 sm:px-8">
          <div className="mb-5 flex items-start gap-3">
            <Checkbox
              id="disclaimer-checkbox"
              checked={isChecked}
              onCheckedChange={(checked) => setIsChecked(checked === true)}
              className="mt-0.5 h-5 w-5 rounded border-2 border-gold/50 data-[state=checked]:border-gold data-[state=checked]:bg-gold data-[state=checked]:text-white transition-all duration-200"
            />
            <label
              htmlFor="disclaimer-checkbox"
              className="cursor-pointer select-none text-xs leading-relaxed text-foreground sm:text-sm"
            >
              I have read and understood the above disclaimer. I agree to the terms and wish to proceed.
            </label>
          </div>

          <Button
            onClick={handleAgree}
            disabled={!isChecked}
            className={cn(
              "h-12 w-full rounded-xl text-sm font-semibold transition-all duration-300 sm:text-base",
              "bg-gradient-to-r from-gold to-gold-dark text-white",
              "shadow-lg hover:from-gold-dark hover:to-gold hover:shadow-xl",
              "disabled:cursor-not-allowed disabled:from-muted disabled:to-muted disabled:text-muted-foreground disabled:opacity-40 disabled:hover:shadow-lg",
            )}
            size="lg"
          >
            I AGREE & PROCEED
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
