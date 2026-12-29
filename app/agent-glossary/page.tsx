import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { GlossaryList } from "@/components/glossary-list";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { defaultOgImage, site } from "@/lib/site";

const TITLE = "Agent Glossary";
const SEO_TITLE = "Agent Glossary: AI Agent Concepts Explained";
const SEO_DESCRIPTION =
  "AI agent concepts explained in simple words, with diagrams: context, inference, programmatic tool calling, agent loop, agent harness, MCP, and more.";
const DESCRIPTION =
  "A growing collection of concise explanations for the concepts behind AI agents.";
const canonical = "/agent-glossary";

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  keywords: [
    "agent glossary",
    "AI agent glossary",
    "AI agent terms",
    "LLM glossary",
    "AI agent concepts",
    "LLM context",
    "context window",
    "LLM inference",
    "tool calling",
    "programmatic tool calling",
    "code mode",
    "agent loop",
    "agent harness",
    "Model Context Protocol",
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

export default function GlossaryPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DefinedTermSet",
          name: SEO_TITLE,
          description: SEO_DESCRIPTION,
          url: `${site.url}${canonical}`,
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            { label: "Agent Glossary", href: "/agent-glossary" },
          ]}
        />
        <h1 className="text-4xl leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <p className="mt-6 text-[13px] text-muted italic">{DESCRIPTION}</p>
        <GlossaryList />
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
