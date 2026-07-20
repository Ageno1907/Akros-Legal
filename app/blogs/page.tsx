import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { ArrowRight, Calendar, User, Tag } from "lucide-react"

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
    image: "legal documents corporate insolvency bankruptcy dark professional",
  },
  {
    slug: "rera-compliance-guide-developers",
    title: "RERA Compliance: A Complete Guide for Real Estate Developers",
    excerpt:
      "Everything real estate developers need to know about RERA compliance, registration requirements, and avoiding common pitfalls in project execution.",
    author: "Adv. Lisha Sharma",
    date: "December 28, 2024",
    category: "Real Estate Law",
    image: "real estate construction building development dark professional",
  },
  {
    slug: "white-collar-crime-defense-strategies",
    title: "Effective Defense Strategies in White-Collar Crime Cases",
    excerpt:
      "A comprehensive overview of defense strategies, procedural safeguards, and best practices when facing economic offence allegations.",
    author: "Adv. Achint Kumar",
    date: "December 20, 2024",
    category: "Criminal Defense",
    image: "criminal defense lawyer courtroom dark professional",
  },
  {
    slug: "employment-law-remote-work",
    title: "Employment Law Considerations for Remote Work Policies",
    excerpt:
      "Navigating the legal landscape of remote work arrangements, including policy drafting, compliance requirements, and dispute prevention.",
    author: "Adv. Lisha Sharma",
    date: "December 15, 2024",
    category: "Employment Law",
    image: "remote work office employment professional dark",
  },
  {
    slug: "intellectual-property-digital-age",
    title: "Protecting Intellectual Property in the Digital Age",
    excerpt:
      "Understanding the challenges and strategies for IP protection in an increasingly digital world, from online infringement to NFTs.",
    author: "Legal Team",
    date: "December 10, 2024",
    category: "Intellectual Property",
    image: "technology digital innovation intellectual property dark",
  },
  {
    slug: "arbitration-vs-litigation",
    title: "Arbitration vs. Litigation: Choosing the Right Forum",
    excerpt:
      "A practical guide to help businesses decide between arbitration and litigation for dispute resolution, considering factors like cost, time, and enforceability.",
    author: "Adv. Achint Kumar",
    date: "December 5, 2024",
    category: "Dispute Resolution",
    image: "arbitration mediation dispute resolution dark professional",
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
          backgroundQuery="law library books study research dark professional"
        />

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Blog Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <article
                  key={post.slug}
                  className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors group"
                >
                  <Link href={`/blogs/${post.slug}`}>
                    <div
                      className="aspect-video bg-muted"
                      style={{
                        backgroundImage: `url(/placeholder.svg?height=300&width=500&query=${encodeURIComponent(post.image)})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                  </Link>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Tag className="h-4 w-4 text-primary" />
                      <span className="text-primary text-sm font-medium">{post.category}</span>
                    </div>
                    <Link href={`/blogs/${post.slug}`}>
                      <h2 className="font-serif text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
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
                      className="inline-flex items-center text-primary text-sm font-medium mt-4 group-hover:underline"
                    >
                      Read More
                      <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Newsletter Signup */}
            <div className="mt-16 bg-secondary/30 rounded-lg p-8 md:p-12 text-center">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">Stay Informed</h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Subscribe to our newsletter for the latest legal insights, regulatory updates, and expert analysis
                delivered to your inbox.
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-input border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
