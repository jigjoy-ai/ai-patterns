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

const entry = glossary.find((item) => item.slug === "code-execution-output")!;
const TITLE = entry.term;
const DESCRIPTION = entry.seoDescription;
const canonical = entry.href;
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;
const imageUrl = "/agent-glossary/code-execution-output/code-execution-output.png";
const imageAlt =
  "Diagram of code execution output: three tool call outputs with 500 rows stay where the script runs, outside the context. Only the code execution output with 5 rows enters the context.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "code execution output",
    "code execution result",
    "program output",
    "code mode",
    "programmatic tool calling",
    "reduce context size",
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

export default function CodeExecutionOutputPage() {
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
            Code execution output is a context item that contains what the script returned after it ran.
          </p>

          <figure className="my-10">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={616}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mb-6">
            While the script runs, its tools can return a lot of data. That data stays where the script runs. The model sees only the final output.
          </p>

          <p className="mb-6">
            For example, the tools may return 500 rows, but the script returns only the 5 that matter. This saves space in the <Link
              href="/agent-glossary/context-window"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              context window
            </Link>.
          </p>

          <p className="mb-6">
            If the script fails, the output can contain the error, so the model can fix the script and try again.
          </p>

          <p>
            The model cannot see what the script left out, so the script should return everything needed for the answer.
          </p>
        </div>

        <RelatedLinks term="code-execution-output" />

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
