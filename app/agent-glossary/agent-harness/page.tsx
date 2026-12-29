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

const entry = glossary.find((item) => item.slug === "agent-harness")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;
const imageUrl = "/agent-glossary/agent-harness/agent-harness-domains.png";
const imageAlt =
  "Diagram of the agent harness domain. Agent Control, the core domain, is in the center. Around it are seven supporting subdomains: Agent Behavior, Agent Memory, Agent Collaboration, Model Inference, Environment and Execution, Agent Security, and Agent Recovery.";

const subdomains = [
  {
    name: "Agent Control",
    text: "decides what runs next, and whether it runs, waits, or stops.",
  },
  {
    name: "Agent Behavior",
    text: "shapes how the agent acts, through instructions, tools, and skills.",
  },
  {
    name: "Agent Memory",
    text: "keeps what the agent learned and finds it again when needed.",
  },
  {
    name: "Agent Collaboration",
    text: "lets agents and people communicate, share work, and hand it over.",
  },
  {
    name: "Model Inference",
    text: "connects to LLM providers, chooses the model, and streams its output.",
  },
  {
    name: "Environment and Execution",
    text: "is where the work runs: a local machine, the cloud, or a sandbox.",
  },
  {
    name: "Agent Security",
    text: "sets what the agent is allowed to do and access.",
  },
  {
    name: "Agent Recovery",
    text: "helps the agent continue after something fails.",
  },
];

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
    "agent harness architecture",
    "agent control",
    "core domain",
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
            A harness, or <strong className="font-medium text-ink">agent harness</strong>, is the software that runs and manages an agent,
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
            In Domain-Driven Design, a domain is the problem area that software
            is built for. The agent harness is a domain, and it can be divided
            into smaller parts, called subdomains:
          </p>

          <ul className="mb-6 list-disc space-y-2 pl-5">
            {subdomains.map(({ name, text }) => (
              <li key={name}>
                <strong className="font-medium text-ink">{name}</strong> {text}
              </li>
            ))}
          </ul>

          <p>
            Agent Control is the core domain because it drives the{" "}
            <Link href="/agent-glossary/agent-loop" className={linkClass}>
              agent loop
            </Link>{" "}
            and all the other parts meet there. The rest are supporting
            subdomains: the harness needs them, but they work around the
            decisions that Agent Control makes.
          </p>
        </div>

        <RelatedLinks term="agent-harness" />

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
