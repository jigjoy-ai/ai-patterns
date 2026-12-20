import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { PatternList } from "@/components/pattern-list";
import { SiteFooter } from "@/components/site-footer";
import { patterns } from "@/data/patterns";
import { defaultOgImage, site } from "@/lib/site";

const TITLE = "Design Patterns";
const DESCRIPTION = "A growing collection of design patterns for AI systems.";
const canonical = "/design-patterns";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "a pattern language for ai agents",
    "agentic systems",
    "AI system patterns",
    "design patterns",
    "LLM gateway",
    "behavior policy",
    "rule engine",
    "gearbox",
    "backlog pattern",
    "loop backlog",
    "loop checkpoints",
    "version control",
    "agent loop",
    "AI agents",
    "Miodrag Vilotijević",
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
    title: TITLE,
    description: DESCRIPTION,
    url: canonical,
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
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
          name: TITLE,
          description: DESCRIPTION,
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
              label: "Design Patterns",
              href: "/design-patterns",
            },
          ]}
        />
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <p className="mt-6 text-[13px] text-muted italic">{DESCRIPTION}</p>
        <PatternList />
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
