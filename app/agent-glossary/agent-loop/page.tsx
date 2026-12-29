import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { RelatedLinks } from "@/components/related-links";
import { SiteFooter } from "@/components/site-footer";
import { glossary } from "@/data/glossary";
import { site } from "@/lib/site";
import { FavoriteQuote } from "@/components/favorite-quote";

const entry = glossary.find((item) => item.slug === "agent-loop")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;
const imageUrl = "/agent-glossary/agent-loop/agent-loop.png";
const imageAlt =
  "Diagram of an agent loop: context preparation leads to model inference, which either returns an agent response when done or requests tool calls. Tool results are appended to the context for the next cycle.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "agent loop",
    "what is an agent loop",
    "AI agent loop",
    "agentic loop",
    "inference",
    "tool calling",
    "tool execution",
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
    title: entry.seoTitle,
    description: DESCRIPTION,
    url: canonical,
    siteName: site.name,
    locale: "en_US",
    type: "article",
    images: [
      {
        url: thumbnailUrl,
        width: 2400,
        height: 1260,
        alt: thumbnailAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: entry.seoTitle,
    description: DESCRIPTION,
    creator: site.twitter,
    images: [
      {
        url: thumbnailUrl,
        alt: thumbnailAlt,
      },
    ],
  },
};

export default function AgentLoopPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DefinedTerm",
          name: TITLE,
          description: entry.definition,
          url: `${site.url}${canonical}`,
          image: `${site.url}${imageUrl}`,
          inDefinedTermSet: `${site.url}/agent-glossary`,
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            { label: "Agent Glossary", href: "/agent-glossary" },
            { label: TITLE, href: canonical },
          ]}
        />
        <h1 className="text-4xl leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>

        <div className="mt-10 text-[15px] leading-relaxed text-ink/80">
          <p className="mb-6">
            A loop, or <strong className="font-medium text-ink">agent loop</strong>, is a repeated cycle of inference, tool execution, and
            feedback through which an agent works toward a goal.
          </p>

          <figure className="my-10">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={700}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mb-6">
            Each cycle starts with an inference request. The model consumes the
            provided context and produces an answer or requests tool execution
            through tool calls.
          </p>

          <p className="mb-6">
            When tools are called, the application executes them and adds their
            outputs to the context alongside the corresponding tool calls. This
            feedback becomes available to the model in the next inference
            request, allowing it to use the results and decide what to do next.
          </p>

          <p>
            The cycle continues until the model produces an answer without
            further tool calls, or the application stops or pauses
            execution—for example, when a limit is reached or human input is
            required.
          </p>
        </div>

        <RelatedLinks term="agent-loop" />

        <p className="mt-16">
          <Link
            href="/agent-glossary"
            className="text-[15px] text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
          >
            Back to the glossary
          </Link>
        </p>

        <FavoriteQuote />
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
