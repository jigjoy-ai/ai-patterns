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

const entry = glossary.find((item) => item.slug === "tool-call")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;
const imageUrl = "/agent-glossary/tool-call/tool-call.png";
const imageAlt =
  "Diagram of a tool call: the model generates a tool call with a name, get_weather, the argument city: Belgrade, and an ID, call_1.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "tool call",
    "what is a tool call",
    "function call",
    "tool call output",
    "tool call arguments",
    "tool call ID",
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

export default function ToolCallPage() {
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
            A tool call is a context item in which the model asks to use a tool. It is also called a function call.
          </p>

          <figure className="my-10">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={560}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mb-6">
            A tool call has three parts:
          </p>

          <ul className="mb-6 list-disc space-y-2 pl-5">
            <li>
              <strong className="font-medium text-ink">Name</strong> — which <Link
              href="/agent-glossary/tool"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              tool
            </Link> to use.
            </li>
            <li>
              <strong className="font-medium text-ink">Arguments</strong> — the information the tool needs, such as the name of a city.
            </li>
            <li>
              <strong className="font-medium text-ink">ID</strong> — a label that connects the call with its output.
            </li>
          </ul>

          <p className="mb-6">
            A tool call is only a request. Nothing happens until the tool is run.
          </p>

          <p className="mb-6">
            What the tool returns is added to the context as a <strong className="font-medium text-ink">tool call output</strong>, with the same ID. The model then reads it and decides what to do next.
          </p>

          <p>
            Read about the whole process in <Link
              href="/agent-glossary/tool-calling"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              tool calling
            </Link>.
          </p>
        </div>

        <RelatedLinks term="tool-call" />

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
