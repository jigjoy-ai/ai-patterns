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

const entry = glossary.find((item) => item.slug === "streaming-inference")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;
const imageUrl = "/agent-glossary/streaming-inference/streaming-inference.png";
const imageAlt =
  "Diagram comparing inference and streaming inference over time. With inference, the application waits and then gets the full response at once. With streaming inference, it gets five events with partial context items, and then a final event with the model answer.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "streaming inference",
    "LLM streaming",
    "what is LLM streaming",
    "inference streaming",
    "streaming events",
    "token streaming",
    "streaming responses",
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

export default function StreamingInferencePage() {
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
            Streaming inference is the process in which a model streams its response through events, as it generates it.
          </p>

          <figure className="my-10">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={532}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mb-6">
            A model does not just generate text. It consumes <Link
              href="/agent-glossary/context-items"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              context items
            </Link> and produces new ones. With regular <Link
              href="/agent-glossary/inference"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              inference
            </Link>, the application waits until they are all ready.
          </p>

          <p className="mb-6">
            With streaming, each event contains a partial context item: the next few tokens of it. The final event completes the response, for example with a <Link
              href="/agent-glossary/assistant-message"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              model answer
            </Link>.
          </p>

          <p>
            This is why text in a chat appears little by little. The model does not work faster, but the user sees the first words sooner.
          </p>
        </div>

        <RelatedLinks term="streaming-inference" />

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
