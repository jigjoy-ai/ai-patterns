import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PostAuthor } from "@/components/post-author";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { posts } from "@/data/posts";
import { site } from "@/lib/site";
import { FavoriteQuote } from "@/components/favorite-quote";

const post = posts.find((item) => item.slug === "what-is-a-design-pattern")!;
const TITLE = post.title;
const DESCRIPTION = post.description;
const canonical = post.href;
const imageUrl = post.image;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: post.author.name, url: post.author.url }],
  creator: post.author.name,
  alternates: {
    canonical,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: canonical,
    siteName: site.name,
    locale: "en_US",
    type: "article",
    publishedTime: post.publishedAt,
    authors: [post.author.name],
    images: [
      {
        url: imageUrl,
        width: 2400,
        height: 1260,
        alt: post.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: post.author.twitter,
    images: [
      {
        url: imageUrl,
        alt: post.imageAlt,
      },
    ],
  },
};

export default function WhatIsADesignPattern() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: TITLE,
          description: DESCRIPTION,
          image: `${site.url}${imageUrl}`,
          datePublished: post.publishedAt,
          dateModified: post.publishedAt,
          author: {
            "@type": "Person",
            name: post.author.name,
            url: post.author.url,
          },
          publisher: {
            "@type": "Organization",
            name: site.name,
            url: site.url,
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${site.url}${canonical}`,
          },
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: TITLE, href: canonical },
          ]}
        />
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <p className="mt-6 text-[13px] text-muted italic">{DESCRIPTION}</p>

        <div className="mt-10 text-[15px] leading-relaxed text-ink/80">
          <p className="mt-0">
            Structure shapes success.
          </p>

          <p className="mt-4">
            So let&rsquo;s take a look at what a design pattern is.
          </p>

          <p className="mt-4">
            A design pattern is a solution to a recurring problem.
            It emerges when you&rsquo;re designing something and hit
            a wall. If other people keep hitting the same wall, your
            solution has the potential to become a design pattern.
          </p>

          <p className="mt-4">
            It&rsquo;s an iterative process. No one gets a design
            pattern right in a single shot. Even LLMs struggle with
            this.
          </p>

          <p className="mt-4">
            Every design pattern has a name, usually associated with
            the solution itself. Dependency Injection, Strategy,
            Memento...
          </p>

          <p className="mt-4">
            But a great name goes much further. It captures the
            essence of the entire design and reframes how people
            think about the problem.
          </p>

          <figure className="my-8">
            <Image
              src="/design-patterns/gearbox/thumbnail.png"
              alt="A gearbox with Manual, Cruise and Conditional slots steers an agent loop that cycles between inference and tool calls"
              width={1680}
              height={462}
              className="h-auto w-full rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              The{" "}
              <Link href="/design-patterns/gearbox" className={textLink}>
                Gearbox
              </Link>{" "}
              pattern: the name tells you how to think about the loop.
            </figcaption>
          </figure>

          <p className="mt-4">
            Much like terminology in medicine, it gives us a shared
            vocabulary to describe a particular part of a system.
          </p>

          <p className="mt-4">
            And just like any medication, every design pattern comes
            with benefits and side effects.
          </p>

          <p className="mt-4">
            There&rsquo;s a specific context in which it should be
            applied. Outside of that context, you might end up with
            nothing but side effects. Even within the right context,
            there&rsquo;s always a trade-off.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/what-is-a-design-pattern/gearbox-card.png"
              alt="Design pattern card for Gearbox, laid out like a medicine label, with its name, problem, solution, when to use it, when not to use it, benefits and side effects"
              width={1680}
              height={1700}
              className="h-auto w-full rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              A design pattern card for Gearbox, written like a medicine label.
            </figcaption>
          </figure>

          <p className="mt-4">
            But applying a design pattern is one thing. Recognizing
            a recurring problem, landing on a solution, and giving
            it a meaningful name is another.
          </p>

          <p className="mt-4">
            And this is where Domain-Driven Design comes into play.
          </p>

          <p className="mt-4">
            It helps you discover and develop a collection of highly
            cohesive design patterns within a particular domain,
            connected through a coherent, shared language.
          </p>

          <p className="mt-4">
            If this sounds too abstract to you, follow me.
          </p>

          <p className="mt-4">
            I&rsquo;m doing exactly that in public, in what I
            believe is one of the most complex domains in software
            engineering today.
          </p>

          <p className="mt-4">
            AI agent operation and collaboration.
          </p>
        </div>

        <p className="mt-4 text-[15px] leading-relaxed text-ink/80">
          Follow me on{" "}
          <a
            href={post.author.url}
            target="_blank"
            rel="noopener noreferrer"
            className={textLink}
          >
            X
          </a>{" "}
          and{" "}
          <a
            href={post.author.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={textLink}
          >
            LinkedIn
          </a>
          .
        </p>

        <PostAuthor author={post.author} />

        <p className="mt-8 border-t border-line pt-8">
          <Link href="/" className={`text-[15px] ${textLink}`}>
            Back to homepage
          </Link>
        </p>

        <FavoriteQuote />
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
