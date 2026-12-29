import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { glossary } from "@/data/glossary";
import { site } from "@/lib/site";
import { FavoriteQuote } from "@/components/favorite-quote";

const entry = glossary.find((item) => item.slug === "agent-harness")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;
const imageUrl = "/agent-glossary/agent-harness/agent-harness.png";
const imageAlt =
  "Diagram of an agent harness: the model sits outside the harness and connects through a gateway to the agent loop at its center. Around the loop are skills, context, memory, sub-agents, tools, hooks, sandbox, verify, traces, and evals.";

const linkClass =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "agent harness",
    "what is an agent harness",
    "AI agent harness",
    "LLM harness",
    "agent loop",
    "agent memory",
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

export default function AgentHarnessPage() {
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
            An agent harness is the software that runs and manages an agent,
            including its loop, state, memory, and access to tools and skills.
          </p>

          <figure className="my-10">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={1120}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mb-6">
            The model only generates content from the context it receives. The
            harness is everything around it: it drives the{" "}
            <Link href="/agent-glossary/agent-loop" className={linkClass}>
              agent loop
            </Link>
            , assembles the{" "}
            <Link href="/agent-glossary/context" className={linkClass}>
              context
            </Link>{" "}
            for each inference request, and decides what happens with the
            model&apos;s output.
          </p>

          <p>
            In other words, the harness handles everything the model cannot do
            on its own: it runs tools, keeps track of what has happened, and
            keeps the agent within its limits. The same model can behave very
            differently depending on the harness that runs it.
          </p>
        </div>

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
