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

const entry = glossary.find((item) => item.slug === "code-execution")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;
const imageUrl = "/agent-glossary/code-execution/code-execution.png";
const imageAlt =
  "Diagram of code execution: the model generates a script that gets errors, picks the first five services, adds the latency of each one, and returns them.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "code execution",
    "LLM code execution",
    "code execution tool",
    "programmatic tool calling",
    "code mode",
    "sandbox",
    "context item",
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

export default function CodeExecutionPage() {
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
            Code execution is a context item that contains a script the model wrote to call tools.
          </p>

          <figure className="my-10">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={546}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mb-6">
            The script can call many tools, repeat steps, and sort or filter what the tools return. In the example, it finds the five services with the most errors and gets the latency of each one.
          </p>

          <p className="mb-6">
            With a <Link
              href="/agent-glossary/tool-call"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              tool call
            </Link>, the model asks for one tool. With code execution, one script can call many.
          </p>

          <p className="mb-6">
            Like a tool call, it is only a request. The script still has to be run, usually in an isolated environment called a <strong className="font-medium text-ink">sandbox</strong>.
          </p>

          <p className="mb-6">
            Providers use different names for this item. Anthropic calls it code execution, and OpenAI calls it a program.
          </p>

          <p>
            What comes back is the <Link
              href="/agent-glossary/code-execution-output"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              code execution output
            </Link>.
          </p>
        </div>

        <RelatedLinks term="code-execution" />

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
