"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Quote, Scale, Award, CheckCircle2, GraduationCap } from "lucide-react"
import { RevealHeading } from "@/components/animations/reveal-heading"
import { ScrollAnimation } from "@/components/scroll-animation"
import { cn } from "@/lib/utils"

const foundersData = [
  {
    id: "achint-kumar",
    name: "ACHINT KUMAR",
    title: "Advocate-on-Record, Supreme Court of India",
    expertise: "Civil • Commercial • Criminal • White-Collar Crime • Matrimonial • Arbitration Law",
    badge: "Advocate-on-Record, Supreme Court of India",
    qualifications: "Graduation: Deshbandhu College, DU | LL.B.: Campus Law Centre (CLC), DU",
    statutoryTag: "AOR • SUPREME COURT OF INDIA",
    signaturePath: "M25 65 C 45 20, 65 15, 80 50 C 95 85, 110 35, 130 40 C 145 45, 135 75, 160 65 C 185 55, 195 25, 220 45 C 240 60, 260 50, 280 40",
    paragraphs: [
      "An Advocate-on-Record of the Supreme Court of India and an alumnus of Campus Law Centre, University of Delhi, Mr. Kumar leads the firm's core litigation and dispute resolution practice. He specializes in handling complex disputes across Civil, Commercial, Criminal, White-Collar Crime, Matrimonial, and Arbitration law.",
      "Renowned for his razor-sharp courtroom advocacy and compelling oral arguments, he regularly represents corporate clients and individuals before the Supreme Court of India, High Courts, and major Tribunals. His practice is anchored in strategic preparation, persuasive court presentation, and an unyielding commitment to client success.",
      "“At Akros Legal, our courtroom advocacy is built on meticulous preparation, statutory mastery, and deep integrity. We approach every dispute not just to litigate, but to secure decisive, commercially viable outcomes for those we represent. Our commitment is simple: to advocate with absolute clarity, protect our clients' interests fiercely, and uphold the highest standards of the Bar.”",
    ],
  },
  {
    id: "lisha-sharma",
    name: "LISHA SHARMA",
    title: "Partner – Corporate Governance & Commercial Advisory",
    expertise: "Corporate Governance • Commercial Litigation • Contractual Frameworks • IBC",
    badge: "Corporate & Commercial Practice Head",
    qualifications: "B.A. LL.B.: Department of Law, University of Calcutta, Kolkata",
    statutoryTag: "HEAD • CORPORATE & COMMERCIAL PRACTICE",
    signaturePath: "M20 70 C 40 25, 70 20, 85 45 C 100 70, 125 30, 145 45 C 160 55, 175 35, 195 50 C 215 65, 245 40, 275 35",
    paragraphs: [
      "An alumna of the prestigious Department of Law, University of Calcutta, Ms. Sharma heads the firm’s Corporate Advisory, Governance, and Commercial Practice. She brings extensive experience in advising corporate boards, listed entities, and leadership teams on intricate statutory mandates, board intelligence, and preemptive risk management.",
      "Her practice spans Corporate Governance, Commercial Litigation, Contractual Frameworks, and Insolvency & Bankruptcy (IBC). Known for her analytical foresight and structured approach, she seamlessly bridges boardroom advisory with dispute strategy—ensuring that corporate structures, commercial contracts, and statutory filings are watertight, resilient, and fully aligned with business objectives.",
      "“Sound corporate governance is not merely about compliance—it is the foundation of sustainable enterprise value. At Akros Legal, we design resilient contractual frameworks and governance strategies that mitigate risk before disputes arise. Our goal is to give business leaders the legal clarity and statutory confidence to navigate complex commercial landscapes.”",
    ],
  },
  {
    id: "deependra-singh",
    name: "DEEPENDRA KUMAR SINGH",
    title: "Senior Associate – Litigation & Public Law",
    expertise: "Public Law • Civil-Criminal Litigation • Land Acquisition • Environmental & Service Disputes",
    badge: "Senior Associate – Litigation & Public Law",
    qualifications: "LL.B.: Campus Law Centre (CLC), University of Delhi",
    statutoryTag: "SENIOR ASSOCIATE • LITIGATION & PUBLIC LAW",
    signaturePath: "M30 60 C 50 30, 75 25, 90 45 C 105 65, 130 35, 150 45 C 165 55, 180 30, 200 45 C 220 60, 250 35, 270 30",
    paragraphs: [
      "Mr. Kumar specializes in public law, complex civil-criminal litigation, and trial court advocacy at Akros Legal. He brings deep trial expertise and constitutional insight to matters involving Land Acquisition, Service & Employment Law, Environmental Disputes, and High-Conflict Matrimonial Matters.",
      "Well-versed in evidentiary procedures and courtroom strategy, representing Clients before Courts and Forums. From handling statutory land compensation claims and challenging administrative service orders to litigating environmental compliance and navigating sensitive matrimonial disputes, his practice is anchored in meticulous cross-examination, procedural accuracy, and constitutional safeguards.",
      "“In public law and trial practice, outcome depends on procedural mastery and evidence. Whether defending public service tenure, challenging land acquisition compensation, or litigating before environmental tribunals, we fight for our clients' statutory and constitutional rights with unyielding focus. At Akros Legal, every brief is built on exhaustive preparation, strategic clarity, and trial-tested advocacy.”",
    ],
  },
]

function AnimatedSignature({ name, pathData }: { name: string; pathData: string }) {
  return (
    <svg className="h-16 w-48 text-[#a37b3e]" viewBox="0 0 300 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <motion.path
        d={pathData}
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M40 75 Q 120 85 240 68"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.85 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      />
      <motion.text
        x="35"
        y="42"
        fontFamily="serif"
        fontSize="22"
        fontStyle="italic"
        fill="currentColor"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        {name}
      </motion.text>
    </svg>
  )
}

export function FoundersShowcase() {
  const [activeTab, setActiveTab] = useState(0)
  const currentFounder = foundersData[activeTab]

  return (
    <section className="section-shell relative overflow-hidden bg-gradient-to-b from-background via-ivory/40 to-background py-28 lg:py-36">
      <div className="absolute top-0 right-0 h-[500px] w-[500px] translate-x-1/3 -translate-y-1/4 rounded-full bg-[#a37b3e]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-[500px] w-[500px] -translate-x-1/3 translate-y-1/4 rounded-full bg-[#a37b3e]/5 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollAnimation>
            <span className="mb-4 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#a37b3e] font-serif">
              <span className="h-0.5 w-8 rounded-full bg-[#a37b3e]" />
              LEADERSHIP TESTIMONY
              <span className="h-0.5 w-8 rounded-full bg-[#a37b3e]" />
            </span>
          </ScrollAnimation>

          <RevealHeading
            as="h2"
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight"
          >
            Guided by Integrity & Legal Mastery
          </RevealHeading>

          <ScrollAnimation delay={150}>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed font-serif">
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
                  "relative px-6 py-3.5 rounded-xl font-medium text-sm sm:text-base transition-all duration-300 flex items-center gap-2.5 font-serif",
                  activeTab === idx
                    ? "text-white shadow-lg"
                    : "text-muted-foreground hover:text-foreground hover:bg-ivory/50",
                )}
              >
                {activeTab === idx && (
                  <motion.div
                    layoutId="activeFounderBg"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#a37b3e] to-[#8e682e]"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Scale className="h-4 w-4" />
                  {founder.name}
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
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="luxury-panel rounded-[2.5rem] p-8 sm:p-12 lg:p-16 border border-[#a37b3e]/25 shadow-2xl relative overflow-hidden bg-white"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 text-[#a37b3e] pointer-events-none select-none">
                <Quote className="h-48 w-48 stroke-[1]" />
              </div>

              <div className="grid lg:grid-cols-[1fr_320px] gap-12 lg:gap-16 items-start">
                {/* Main Content Column */}
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/50">
                    <div className="flex items-center gap-3.5">
                      <div className="p-3 rounded-2xl bg-[#a37b3e]/10 border border-[#a37b3e]/25 text-[#a37b3e] shrink-0">
                        <Quote className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
                          {currentFounder.name}
                        </h3>
                        <p className="text-sm font-semibold text-[#a37b3e] tracking-wide mt-0.5 font-serif">
                          {currentFounder.title}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 statutory-tag px-3 py-1.5 rounded-lg bg-[#a37b3e]/8 border border-[#a37b3e]/20 w-fit">
                      {currentFounder.statutoryTag}
                    </div>
                  </div>

                  {/* Qualifications Tag */}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground font-serif bg-ivory/60 p-3 rounded-xl border border-border/50">
                    <GraduationCap className="h-4 w-4 text-[#a37b3e] shrink-0" />
                    <span><strong>Academic Background:</strong> {currentFounder.qualifications}</span>
                  </div>

                  {/* Editorial Body Paragraphs */}
                  <div className="space-y-5 text-foreground/90 text-base sm:text-lg leading-relaxed pt-2 font-serif">
                    {currentFounder.paragraphs.map((p, i) => (
                      <p key={i} className={cn("text-justify", i === 0 && "editorial-dropcap")}>
                        {p}
                      </p>
                    ))}
                  </div>

                  {/* Animated Signature Section */}
                  <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div>
                      <p className="statutory-tag mb-1">
                        OFFICIAL TESTIMONY SIGNATURE
                      </p>
                      <div className="flex items-center gap-4">
                        <AnimatedSignature key={currentFounder.id} name={currentFounder.name} pathData={currentFounder.signaturePath} />
                        <div className="h-10 w-px bg-[#a37b3e]/20" />
                        <div>
                          <p className="font-serif font-bold text-foreground text-sm">{currentFounder.name}</p>
                          <p className="text-xs text-[#a37b3e] font-medium font-serif">{currentFounder.title}, Akros Legal</p>
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-xl bg-[#a37b3e]/10 px-4 py-2.5 border border-[#a37b3e]/20 text-xs font-semibold text-[#a37b3e] font-serif">
                      <Award className="h-4 w-4" />
                      {currentFounder.badge}
                    </div>
                  </div>
                </div>

                {/* Sidebar Card */}
                <div className="luxury-panel rounded-2xl p-6 bg-card/80 border border-border/80 space-y-6">
                  <div className="space-y-2">
                    <span className="statutory-tag">LEADERSHIP CORE</span>
                    <h4 className="font-serif text-xl font-bold text-foreground">Akros Legal Principles</h4>
                  </div>

                  <ul className="space-y-3.5 text-sm font-serif">
                    {[
                      "Structured evaluation & thorough preparation",
                      "Pre-litigation risk mitigation",
                      "High-stakes Supreme & High Court advocacy",
                      "Commercial clarity & technology integration",
                      "Unwavering professional ethics",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-[#a37b3e] shrink-0 mt-0.5" />
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-border/60 font-serif">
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
