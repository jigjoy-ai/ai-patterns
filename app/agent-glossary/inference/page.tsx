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

const entry = glossary.find((item) => item.slug === "inference")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;
const imageUrl = "/agent-glossary/inference/inference.png";
const imageAlt =
  "Diagram of inference: the context, with items such as the system prompt and user prompt, and the parameters, such as the model, tools, and reasoning effort, go into the model. The model produces new context items: reasoning, a tool call, or a model answer. They are added to the context.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "LLM inference",
    "what is LLM inference",
    "inference request",
    "inference parameters",
    "context items",
    "token generation",
    "reasoning effort",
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

export default function InferencePage() {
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
            Inference is the process in which a model produces new <Link
              href="/agent-glossary/context-items"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              context items
            </Link>, based on the existing context and the parameters we provide.
          </p>

          <figure className="my-10">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={840}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mb-6">
            A model does not just generate text. It consumes context items and produces new ones.
          </p>

          <p className="mb-6">
            We give the model two things:
          </p>

          <ul className="mb-6 list-disc space-y-2 pl-5">
            <li>
              <strong className="font-medium text-ink">Context</strong> — what the model reads, such as the system prompt and the user prompt.
            </li>
            <li>
              <strong className="font-medium text-ink">Parameters</strong> — how it should work, such as which model and tools to use, and how much reasoning effort to spend.
            </li>
          </ul>

          <p className="mb-6">
            The model produces <Link
              href="/agent-glossary/reasoning"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              reasoning
            </Link>, a <Link
              href="/agent-glossary/tool-call"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              tool call
            </Link>, a <Link
              href="/agent-glossary/code-execution"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              code execution
            </Link>, or a <Link
              href="/agent-glossary/assistant-message"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              model answer
            </Link>.
          </p>

          <p className="mb-6">
            A model does not remember earlier requests. The new items are added to the <Link
              href="/agent-glossary/context"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              context
            </Link>, so the next inference can use them.
          </p>

          <p>
            To get the items while the model is still generating them, use <Link
              href="/agent-glossary/streaming-inference"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              streaming inference
            </Link>.
          </p>
        </div>

        <RelatedLinks term="inference" />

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
