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

const entry = glossary.find((item) => item.slug === "programmatic-tool-calling")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;
const imageUrl = "/agent-glossary/programmatic-tool-calling/programmatic-tool-calling.png";
const imageAlt =
  "Diagram of programmatic tool calling: the model sends a code execution, the script runs and calls several tools, and one output goes back to the model.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "programmatic tool calling",
    "code mode",
    "what is programmatic tool calling",
    "what is code mode",
    "code mode vs tool calling",
    "code execution",
    "MCP code mode",
    "reduce token usage",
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

export default function ProgrammaticToolCallingPage() {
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
            Programmatic tool calling, also known as Code Mode, is the process in which a model writes a script that calls tools, instead of asking for each call one by one.
          </p>

          <figure className="my-10">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={602}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <ol className="mb-6 list-decimal space-y-2 pl-5">
            <li>
              The model writes a script. This is the <Link
              href="/agent-glossary/code-execution"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              code execution
            </Link> item.
            </li>
            <li>
              The script runs and calls the tools it needs. It can also sort, filter, and combine what they return.
            </li>
            <li>
              The model gets one <Link
              href="/agent-glossary/code-execution-output"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              code execution output
            </Link> with the final result.
            </li>
          </ol>

          <p className="mb-6">
            In <Link
              href="/agent-glossary/tool-calling"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              tool calling
            </Link>, every output goes back to the model before it decides on the next step. In programmatic tool calling, the script does those steps by itself.
          </p>

          <p className="mb-6">
            What it brings:
          </p>

          <ul className="mb-6 list-disc space-y-2 pl-5">
            <li>
              <strong className="font-medium text-ink">Faster</strong> — the model does more in one go.
            </li>
            <li>
              <strong className="font-medium text-ink">More reliable</strong> — code does not guess, it calculates.
            </li>
            <li>
              <strong className="font-medium text-ink">Smaller context</strong> — the model reads the final result, not all the raw data.
            </li>
          </ul>

          <p className="mb-6">
            What it costs:
          </p>

          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="font-medium text-ink">Harder to debug</strong> — one script hides which tool call returned bad data. Log every tool result inside the script.
            </li>
            <li>
              <strong className="font-medium text-ink">Riskier to run</strong> — on your own machine, a generated script can reach your files and credentials. Run it in a sandbox, without raw credentials, and require approval for tools that change data.
            </li>
          </ul>
        </div>

        <RelatedLinks term="programmatic-tool-calling" />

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
