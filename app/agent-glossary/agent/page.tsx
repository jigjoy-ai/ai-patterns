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

const entry = glossary.find((item) => item.slug === "agent")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const imageUrl = "/agent-glossary/agent/agent.png";
const imageAlt =
  "Diagram of an agent: a goal goes into the agent, where the model calls tools and receives their results, and the agent takes actions.";
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "AI agent",
    "what is an AI agent",
    "LLM agent",
    "autonomous agent",
    "agent loop",
    "human-in-the-loop",
    "agent handoff",
    "agent memory",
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

export default function AgentPage() {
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
            An AI agent is an artificial intelligence system that can
            understand a goal, make decisions, use tools, and take actions to
            accomplish a task with minimal human intervention.
          </p>

          <figure className="my-10">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={832}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mb-6">
            The process of making decisions iteratively by getting a response
            repeatedly from the model is called an{" "}
            <Link
              href="/agent-glossary/agent-loop"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              agent loop
            </Link>
            .
          </p>

          <p className="mb-6">
            It prepares the inference requests sent to the model, combining
            instructions, available tool definitions, and context from the
            loop. The model&apos;s output then informs the next step: execute
            tools, request another inference, or finish the task.
          </p>

          <p className="mb-6">
            The agent can also request a human decision through
            human-in-the-loop or transfer responsibility to another agent
            through a handoff.
          </p>

          <p>
            An agent can maintain memory across tasks. The context belongs to
            the loop, while relevant information from the agent&apos;s memory
            can be added to that context for use during inference.
          </p>
        </div>

        <RelatedLinks term="agent" />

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
