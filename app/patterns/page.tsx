import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { PatternBrowser } from "@/components/pattern-browser";
import { PatternList } from "@/components/pattern-list";
import { SiteFooter } from "@/components/site-footer";
import { patterns } from "@/data/patterns";
import { defaultOgImage, site } from "@/lib/site";

const TITLE = "Design Patterns";
const SEO_TITLE = "Design Patterns for AI Agents";
const SEO_DESCRIPTION =
  "A growing collection of design patterns for AI agents, part of A Pattern Language for AI Agents.";
const DESCRIPTION = "A growing collection of design patterns for AI agents.";
const canonical = "/patterns";

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  keywords: [
    "design patterns for AI agents",
    "agentic design patterns",
    "pattern language for AI agents",
    "agent loop",
    "agent harness",
    "gearbox pattern",
    "backlog pattern",
    "loop checkpoints",
    "DNA pattern",
    "LLM gateway",
    "Request Builder pattern",
    "Skills over MCP",
    "AI agents",
  ],
  authors: [{ name: site.author.name, url: site.author.url }],
  creator: site.author.name,
  alternates: {
    canonical,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: canonical,
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    creator: site.twitter,
    images: [defaultOgImage],
  },
};

export default function PatternsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: SEO_TITLE,
          description: SEO_DESCRIPTION,
          url: `${site.url}${canonical}`,
          hasPart: patterns.map((entry) => ({
            "@type": "TechArticle",
            name: entry.name,
            description: entry.summary,
            url: `${site.url}${entry.href}`,
          })),
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            {
              label: "Patterns",
              href: "/patterns",
            },
          ]}
        />
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <PatternBrowser
          description={DESCRIPTION}
          byType={<PatternList view="type" />}
          byDomain={<PatternList view="domain" />}
        />
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
