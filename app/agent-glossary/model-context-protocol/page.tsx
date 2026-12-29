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

const entry = glossary.find((item) => item.slug === "model-context-protocol")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;
const imageUrl =
  "/agent-glossary/model-context-protocol/model-context-protocol.png";
const imageAlt =
  "Diagram of the Model Context Protocol: an agent, in which the LLM calls tools and receives their results, exchanges external tools and data with MCP servers.";

const linkClass =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "Model Context Protocol",
    "MCP",
    "what is MCP",
    "MCP server",
    "MCP tools",
    "MCP client",
    "AI agent tools",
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

export default function ModelContextProtocolPage() {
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
            The Model Context Protocol (MCP) is an open protocol that lets an
            agent discover tools, call them, and retrieve additional context
            from a server.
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
            MCP separates an agent from the systems it works with. The{" "}
            <Link href="/agent-glossary/agent-harness" className={linkClass}>
              agent harness
            </Link>{" "}
            acts as a client and connects to one or more MCP servers. Each
            server exposes capabilities in a standard way, so a tool written
            once can be used by any agent that speaks the protocol.
          </p>

          <p className="mb-6">
            On connection, the client asks the server which tools it offers,
            along with their descriptions and input schemas. These definitions
            are added to the{" "}
            <Link href="/agent-glossary/context" className={linkClass}>
              context
            </Link>
            . When the model issues a{" "}
            <Link href="/agent-glossary/tool-call" className={linkClass}>
              tool call
            </Link>{" "}
            for one of them, the client forwards it to the server and returns
            the result to the model.
          </p>

          <p>
            Besides tools, a server can expose resources, such as files or
            records, and reusable prompts. The agent can read these to bring
            additional information into its context without each integration
            being built into the agent itself.
          </p>
        </div>

        <RelatedLinks term="model-context-protocol" />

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
