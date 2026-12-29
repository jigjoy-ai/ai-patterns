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

const entry = glossary.find((item) => item.slug === "agent-skills")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;
const imageUrl = "/agent-glossary/agent-skills/agent-skills.png";
const imageAlt =
  "Diagram of agent skills: skills stored in the filesystem provide instructions and domain knowledge to an agent, in which the LLM calls tools and receives their results.";

const linkClass =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "agent skills",
    "what are agent skills",
    "SKILL.md",
    "AI agent skills",
    "progressive disclosure",
    "agent harness",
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

export default function AgentSkillsPage() {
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
            Skills, or <strong className="font-medium text-ink">Agent Skills</strong>, are an open format for giving agents
            specialized knowledge and steps to follow for specific tasks.
          </p>

          <figure className="my-10">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={720}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mb-6">
            A skill is a folder with a <code>SKILL.md</code> file at its root.
            The file starts with a short name and description, followed by
            instructions written in plain language. The folder can also hold
            scripts, templates, and reference documents the agent may need
            while doing the task.
          </p>

          <p className="mb-6">
            Skills are loaded progressively. The{" "}
            <Link href="/agent-glossary/agent-harness" className={linkClass}>
              agent harness
            </Link>{" "}
            adds only each skill&apos;s name and description to the{" "}
            <Link href="/agent-glossary/context" className={linkClass}>
              context
            </Link>
            . When a task matches a description, the full instructions are
            read, and supporting files are opened only when they are needed.
            This keeps the context small while many skills stay available.
          </p>

          <p>
            Because the format is open, the same skill can be shared across
            different agents and harnesses, packaging expertise once instead
            of repeating it in every prompt.
          </p>
        </div>

        <RelatedLinks term="agent-skills" />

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
