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

const entry = glossary.find((item) => item.slug === "tool-calling")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;
const imageUrl = "/agent-glossary/tool-calling/tool-calling.png";
const imageAlt =
  "Diagram of tool calling: the model sends a tool call to the application, the application runs the tool, the tool returns its output, and the application sends the output to the model.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "tool calling",
    "LLM tool calling",
    "function calling",
    "what is tool calling",
    "how tool calling works",
    "tool execution",
    "code mode vs tool calling",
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

export default function ToolCallingPage() {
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
            Tool calling, or function calling, is the process in which a model asks for a tool, the application runs it, and the output goes back to the model.
          </p>

          <figure className="my-10">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={518}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <ol className="mb-6 list-decimal space-y-2 pl-5">
            <li>
              The model sends a <Link
              href="/agent-glossary/tool-call"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              tool call
            </Link>. It contains the name of the <Link
              href="/agent-glossary/tool"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              tool
            </Link>, the arguments, and an ID.
            </li>
            <li>
              The application runs the tool with those arguments.
            </li>
            <li>
              The tool returns its output to the application.
            </li>
            <li>
              The application adds the output to the context with the same ID, so the model knows which call it belongs to.
            </li>
          </ol>

          <p className="mb-6">
            The model does not run the tool. It only asks for it. The application decides whether to run it, so it can check the call or ask a person first.
          </p>

          <p className="mb-6">
            After reading the output, the model can call another tool or give its final answer. It can also ask for several tools at once.
          </p>

          <p className="mb-6">
            Some tools, such as web search, can be run by the model provider instead of your application.
          </p>

          <p>
            In <Link
              href="/agent-glossary/programmatic-tool-calling"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              programmatic tool calling
            </Link>, also known as Code Mode, the model writes a script that calls the tools, instead of asking for each call one by one.
          </p>
        </div>

        <RelatedLinks term="tool-calling" />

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
