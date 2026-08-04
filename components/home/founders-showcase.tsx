"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Quote, Scale, Award, ChevronRight, CheckCircle2 } from "lucide-react"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { ScrollAnimation } from "@/components/scroll-animation"
import { cn } from "@/lib/utils"

const foundersData = [
  {
    id: "achint-kumar",
    name: "Adv. Achint Kumar",
    title: "Founder",
    expertise: "Civil • Constitutional • Matrimonial Expertise",
    badge: "Supreme Court & High Court Advocate",
    signatureSvg: (
      <svg className="h-16 w-48 text-gold" viewBox="0 0 300 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M25 65 C 45 20, 65 15, 80 50 C 95 85, 110 35, 130 40 C 145 45, 135 75, 160 65 C 185 55, 195 25, 220 45 C 240 60, 260 50, 280 40"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40 75 Q 120 85 240 68"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.85"
        />
        <text x="35" y="42" fontFamily="serif" fontSize="24" fontStyle="italic" fill="currentColor" opacity="0.9">
          Achint Kumar
        </text>
      </svg>
    ),
    paragraphs: [
      "The practice of law, in my view, is ultimately a responsibility—towards the institution of justice, towards the client, and towards the integrity of one’s own work. Akros Legal was established with this understanding at its core.",
      "My professional experience across civil, criminal, and constitutional litigation—before the Supreme Court of India, High Courts, and statutory tribunals—has underscored the importance of preparation, strategic clarity, and respect for process. Matters involving complex commercial disputes, financial institutions, builder–buyer frameworks, criminal proceedings, and sensitive personal conflicts have consistently reinforced that effective legal representation is shaped as much by analysis and foresight as by advocacy.",
      "Akros Legal was conceived to reflect these lessons in practice. The firm approaches legal issues through structured evaluation, careful risk assessment, and considered strategy, whether at the pre-litigation stage or in contested proceedings. Particular emphasis is placed on understanding the broader legal and regulatory context in which disputes arise, so that advice and representation remain both precise and practical.",
      "As a first-generation practitioner, my professional journey has been shaped by close engagement with the law, the courts, and the practical realities faced by clients. This experience has reinforced the importance of attention to detail, consistency in approach, and respect for process. These values continue to inform the way the firm functions and the standards it seeks to uphold.",
      "Akros Legal is envisioned as a firm that balances tradition with modernity—grounded in legal rigor, yet responsive to the evolving needs of clients and institutions. The emphasis remains on thoughtful counsel, well-prepared advocacy, and professional conduct that reflects credibility and trust.",
      "I remain committed to nurturing a practice that grows steadily, operates responsibly, and contributes meaningfully to the legal profession.",
    ],
  },
  {
    id: "lisha-sharma",
    name: "Adv. Lisha Sharma",
    title: "Co-Founder",
    expertise: "Civil • Corporate • Commercial Expertise",
    badge: "Corporate & Insolvency Specialist",
    signatureSvg: (
      <svg className="h-16 w-48 text-gold" viewBox="0 0 300 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M20 70 C 40 25, 70 20, 85 45 C 100 70, 125 30, 145 45 C 160 55, 175 35, 195 50 C 215 65, 245 40, 275 35"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M50 80 Q 150 90 250 72"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.85"
        />
        <text x="40" y="44" fontFamily="serif" fontSize="24" fontStyle="italic" fill="currentColor" opacity="0.9">
          Lisha Sharma
        </text>
      </svg>
    ),
    paragraphs: [
      "I have always believed that law is not merely about resolving disputes—it is about understanding value, direction, and timing. My journey through insolvency and bankruptcy matters, corporate arrangements, commercial recoveries, and high-stake negotiations has taught me that meaningful outcomes emerge when legal insight is combined with commercial clarity and the courage to choose the right path.",
      "At Akros Legal, my vision is to help build a firm that does not react to problems, but anticipates them. I focus on identifying the core of every issue, mapping the possible routes forward, and guiding clients through decisions that protect value and create stability. For me, growth is not accidental—it is the result of discipline, preparation, and the ability to see beyond the immediate dispute.",
      "As a co-founder, I am driven by the ambition to shape Akros Legal into a firm that stands for sharp thinking, practical wisdom, and fearless execution. The goal is not just to grow, but to build something enduring—an institution trusted for its judgment, resilience, and ability to navigate complexity with confidence.",
    ],
  },
]

export function FoundersShowcase() {
  const [activeTab, setActiveTab] = useState(0)
  const currentFounder = foundersData[activeTab]

  return (
    <section className="section-shell relative overflow-hidden bg-gradient-to-b from-background via-ivory/40 to-background py-28">
      <div className="absolute top-0 right-0 h-[500px] w-[500px] translate-x-1/3 -translate-y-1/4 rounded-full bg-gold/5 blur-[120px]" />
      <div className="absolute bottom-0 left-0 h-[500px] w-[500px] -translate-x-1/3 translate-y-1/4 rounded-full bg-gold/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollAnimation>
            <span className="mb-4 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              <span className="h-0.5 w-8 rounded-full bg-gold" />
              Leadership Testimony
              <span className="h-0.5 w-8 rounded-full bg-gold" />
            </span>
          </ScrollAnimation>

          <RevealHeading
            as="h2"
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight"
          >
            Guided by Integrity & Legal Mastery
          </RevealHeading>

          <ScrollAnimation delay={150}>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Read the vision, experience, and commitment of our founding partners as they shape the future of
              contemporary legal advocacy in India.
            </p>
          </ScrollAnimation>
        </div>

        {/* Tab Switchers */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex max-w-full flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl bg-card border border-border/80 shadow-md backdrop-blur-md">
            {foundersData.map((founder, idx) => (
              <button
                key={founder.id}
                onClick={() => setActiveTab(idx)}
                className={cn(
                  "relative px-6 py-3.5 rounded-xl font-medium text-sm sm:text-base transition-all duration-300 flex items-center gap-2.5",
                  activeTab === idx
                    ? "text-white shadow-lg"
                    : "text-muted-foreground hover:text-foreground hover:bg-ivory/50",
                )}
              >
                {activeTab === idx && (
                  <motion.div
                    layoutId="activeFounderBg"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-gold to-gold-dark"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Scale className="h-4 w-4" />
                  {founder.name}
                  <span className="text-xs opacity-80 font-serif font-normal">({founder.title})</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Testimony Display Card */}
        <div className="relative min-h-[480px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentFounder.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="luxury-panel rounded-[2.5rem] p-8 sm:p-12 lg:p-16 border border-gold/25 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 text-gold pointer-events-none">
                <Quote className="h-48 w-48 stroke-[1]" />
              </div>

              <div className="grid lg:grid-cols-[1fr_320px] gap-12 lg:gap-16 items-start">
                {/* Main Content */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-gold/10 border border-gold/25 text-gold">
                      <Quote className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
                        {currentFounder.name}
                      </h3>
                      <p className="text-sm font-medium text-gold tracking-wide mt-0.5">
                        {currentFounder.expertise}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-5 text-foreground/90 text-base sm:text-lg leading-relaxed pt-4 border-t border-border/60">
                    {currentFounder.paragraphs.map((p, i) => (
                      <p key={i} className="text-justify first-letter:text-2xl first-letter:font-serif first-letter:text-gold">
                        {p}
                      </p>
                    ))}
                  </div>

                  {/* Signature Section */}
                  <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium mb-1">
                        Official Testimony Signature
                      </p>
                      <div className="flex items-center gap-4">
                        {currentFounder.signatureSvg}
                        <div className="h-10 w-px bg-gold/20" />
                        <div>
                          <p className="font-serif font-bold text-foreground text-sm">{currentFounder.name}</p>
                          <p className="text-xs text-gold font-medium">{currentFounder.title}, Akros Legal</p>
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-xl bg-gold/10 px-4 py-2.5 border border-gold/20 text-xs font-semibold text-gold">
                      <Award className="h-4 w-4" />
                      {currentFounder.badge}
                    </div>
                  </div>
                </div>

                {/* Sidebar Card */}
                <div className="luxury-panel rounded-2xl p-6 bg-card/80 border border-border/80 space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-widest text-gold font-semibold">Leadership Core</span>
                    <h4 className="font-serif text-xl font-bold text-foreground">Akros Legal Principles</h4>
                  </div>

                  <ul className="space-y-3.5 text-sm">
                    {[
                      "Structured evaluation & thorough preparation",
                      "Pre-litigation risk mitigation",
                      "High-stakes Supreme & High Court advocacy",
                      "Commercial clarity & technology integration",
                      "Unwavering professional ethics",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-border/60">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Representing clients across civil, corporate, insolvency, and constitutional disputes with precision.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
