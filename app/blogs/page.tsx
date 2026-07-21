import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, Tag, User } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { PageHero } from "@/components/page-hero"
import { ScrollAnimation } from "@/components/scroll-animation"

export const metadata: Metadata = {
  title: "Blogs | Akros Legal - Legal Insights & Updates",
  description:
    "Stay informed with legal insights, updates, and analysis from Akros Legal. Expert commentary on Indian law, regulatory changes, and legal trends.",
}

const blogPosts = [
  {
    slug: "understanding-ibc-amendments-2025",
    title: "Understanding the Key IBC Amendments of 2025",
    excerpt:
      "An in-depth analysis of the recent amendments to the Insolvency and Bankruptcy Code and their implications for stakeholders in corporate insolvency proceedings.",
    author: "Adv. Achint Kumar",
    date: "January 5, 2025",
    category: "Bankruptcy & Insolvency",
    image: "/elegant-modern-courthouse-interior-light-marble-co.jpg",
  },
  {
    slug: "rera-compliance-guide-developers",
    title: "RERA Compliance: A Complete Guide for Real Estate Developers",
    excerpt:
      "Everything real estate developers need to know about RERA compliance, registration requirements, and avoiding common pitfalls in project execution.",
    author: "Adv. Lisha Sharma",
    date: "December 28, 2024",
    category: "Real Estate Law",
    image: "/modern-glass-building-architecture-light-elegant-m.jpg",
  },
  {
    slug: "white-collar-crime-defense-strategies",
    title: "Effective Defense Strategies in White-Collar Crime Cases",
    excerpt:
      "A comprehensive overview of defense strategies, procedural safeguards, and best practices when facing economic offence allegations.",
    author: "Adv. Achint Kumar",
    date: "December 20, 2024",
    category: "Criminal Defense",
    image: "/scales-of-justice-golden-elegant-marble-background.jpg",
  },
  {
    slug: "employment-law-remote-work",
    title: "Employment Law Considerations for Remote Work Policies",
    excerpt:
      "Navigating the legal landscape of remote work arrangements, including policy drafting, compliance requirements, and dispute prevention.",
    author: "Adv. Lisha Sharma",
    date: "December 15, 2024",
    category: "Employment Law",
    image: "/professional-lawyers-team-meeting-modern-office-el.jpg",
  },
  {
    slug: "intellectual-property-digital-age",
    title: "Protecting Intellectual Property in the Digital Age",
    excerpt:
      "Understanding the challenges and strategies for IP protection in an increasingly digital world, from online infringement to NFTs.",
    author: "Legal Team",
    date: "December 10, 2024",
    category: "Intellectual Property",
    image: "/elegant-law-library-books-warm-lighting-wooden-she.jpg",
  },
  {
    slug: "arbitration-vs-litigation",
    title: "Arbitration vs. Litigation: Choosing the Right Forum",
    excerpt:
      "A practical guide to help businesses decide between arbitration and litigation for dispute resolution, considering factors like cost, time, and enforceability.",
    author: "Adv. Achint Kumar",
    date: "December 5, 2024",
    category: "Dispute Resolution",
    image: "/greek-columns-marble-classical-architecture.jpg",
  },
]

export default function BlogsPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Legal Insights & Updates"
          subtitle="Expert analysis and commentary on legal developments"
          backgroundImage="/elegant-law-library-books-warm-lighting-wooden-she.jpg"
        />

        <section className="section-shell py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogPosts.map((post, index) => (
                <ScrollAnimation key={post.slug} delay={index * 80}>
                  <article className="luxury-panel card-hover group overflow-hidden rounded-[1.5rem]">
                    <Link href={`/blogs/${post.slug}`} className="block overflow-hidden">
                      <div className="relative aspect-video">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </div>
                    </Link>
                    <div className="p-6">
                      <div className="mb-3 flex items-center gap-2">
                        <Tag className="h-4 w-4 text-gold" />
                        <span className="text-sm font-medium text-gold">{post.category}</span>
                      </div>
                      <Link href={`/blogs/${post.slug}`}>
                        <h2 className="mb-3 line-clamp-2 font-serif text-xl font-bold text-foreground transition-colors group-hover:text-gold">
                          {post.title}
                        </h2>
                      </Link>
                      <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      <Link
                        href={`/blogs/${post.slug}`}
                        className="mt-4 inline-flex items-center text-sm font-medium text-gold"
                      >
                        Read More
                        <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                </ScrollAnimation>
              ))}
            </div>

            <ScrollAnimation delay={180} className="mt-16">
              <div className="luxury-panel rounded-[2rem] p-8 text-center md:p-12">
                <h2 className="mb-4 font-serif text-2xl font-bold text-foreground md:text-3xl">Stay Informed</h2>
                <p className="mx-auto mb-6 max-w-xl text-muted-foreground">
                  Subscribe to our newsletter for the latest legal insights, regulatory updates, and expert analysis
                  delivered to your inbox.
                </p>
                <form className="mx-auto flex max-w-md flex-col gap-4 sm:flex-row">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 rounded-xl border border-border bg-input px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-gradient-to-r from-gold to-gold-dark px-6 py-3 font-medium text-white transition-opacity hover:opacity-95"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </ScrollAnimation>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
