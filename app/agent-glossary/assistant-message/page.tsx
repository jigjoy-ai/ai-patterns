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

const entry = glossary.find((item) => item.slug === "assistant-message")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const imageUrl = "/agent-glossary/assistant-message/assistant-message.png";
const imageAlt =
  "Diagram of a model's context with the model answer highlighted as the final item, after the system prompt, user prompt, reasoning, tool call, tool call output, code execution, and code execution output.";
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "model answer",
    "assistant message",
    "assistant role",
    "LLM response",
    "context item",
    "conversation history",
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

export default function AssistantMessagePage() {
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
            A model answer or{" "}
            <strong className="font-medium text-ink">assistant message</strong> is a
            context item containing the model&apos;s final response to the
            user. It may provide a result, explain something, or ask for
            clarification.
          </p>

          <figure className="my-10">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={1119}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mb-6">
            The model can produce an answer directly or after requesting tool
            calls and processing their results. Depending on the model, the
            answer may contain text, images, audio, or other supported content.
          </p>

          <p>
            The answer becomes part of the conversation context and can be
            included in future requests so the model knows what it previously
            communicated.
          </p>
        </div>

        <RelatedLinks term="assistant-message" />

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
