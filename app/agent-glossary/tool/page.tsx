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

const entry = glossary.find((item) => item.slug === "tool")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;
const imageUrl = "/agent-glossary/tool/tool.png";
const imageAlt =
  "Diagram of a tool with a name, get_weather, a description, returns the weather in a city, and a parameter, city, given to the model.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "AI agent tools",
    "LLM tools",
    "what is a tool in AI",
    "tool definition",
    "tool description",
    "tool parameters",
    "function calling",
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

export default function ToolPage() {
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
            A tool is a function that a model can ask to use, such as searching the web, reading a file, or sending an email.
          </p>

          <p className="mb-6">
            A model can only generate content. Tools let an agent get new information and do things in the outside world.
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
            The model does not see the code of the tool. It sees a <strong className="font-medium text-ink">tool definition</strong>, which is part of its context and has three parts:
          </p>

          <ul className="mb-6 list-disc space-y-2 pl-5">
            <li>
              <strong className="font-medium text-ink">Name</strong> — what the tool is called.
            </li>
            <li>
              <strong className="font-medium text-ink">Description</strong> — what the tool does and when to use it.
            </li>
            <li>
              <strong className="font-medium text-ink">Parameters</strong> — what information the tool needs.
            </li>
          </ul>

          <p className="mb-6">
            A clear description matters, because the model uses it to choose the right tool.
          </p>

          <p className="mb-6">
            Every definition takes up space in the context, so it is better to give the model only the tools it needs.
          </p>

          <p>
            Read how a model uses a tool in <Link
              href="/agent-glossary/tool-calling"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              tool calling
            </Link>.
          </p>
        </div>

        <RelatedLinks term="tool" />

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
