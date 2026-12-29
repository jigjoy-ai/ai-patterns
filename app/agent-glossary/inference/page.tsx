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
  "Diagram of inference: context goes into the model and a response comes out. Without streaming, the user waits and then gets the full response at once. With streaming, the response arrives in parts.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "LLM inference",
    "what is LLM inference",
    "inference request",
    "LLM streaming",
    "streaming responses",
    "token generation",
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
            Inference is the process in which a model reads its context and generates a response.
          </p>

          <figure className="my-10">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={686}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mb-6">
            An application sends the context to the model. This is called an <strong className="font-medium text-ink">inference request</strong>. The model reads the context and writes its response piece by piece. These small pieces are called <strong className="font-medium text-ink">tokens</strong>.
          </p>

          <p className="mb-6">
            The response can be an answer for the user, a request to use a tool, or both.
          </p>

          <p className="mb-6">
            A model does not remember earlier requests by itself. Everything it needs to know has to be in the <Link
              href="/agent-glossary/context"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              context
            </Link>.
          </p>

          <h2
            id="streaming"
            className="mt-12 mb-4 text-2xl leading-tight tracking-tight text-ink"
          >
            Streaming
          </h2>

          <p className="mb-6">
            Without streaming, the application waits until the whole response is ready. With <strong className="font-medium text-ink">streaming</strong>, it receives the response in small parts while the model is still writing it.
          </p>

          <p className="mb-6">
            This is why text in a chat appears little by little. Streaming does not make the model write faster. The user just sees the first words sooner.
          </p>

          <p>
            An application can also react early, for example by stopping a response that is going in the wrong direction.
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
