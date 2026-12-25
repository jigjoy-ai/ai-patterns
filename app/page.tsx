import type { Metadata } from "next";
import Link from "next/link";
import { DiscordCommunity } from "@/components/discord-community";
import { NewsletterForm } from "@/components/newsletter-form";
import { PinnedPostCard } from "@/components/pinned-post-card";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import { getPinnedPosts } from "@/data/posts";
import { defaultOgImage, site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: site.title,
  },
  description: site.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    creator: site.twitter,
    images: [defaultOgImage],
  },
};

export default function Home() {
  return (
    <div className="flex flex-col gap-16 lg:gap-20">
      <h1 className="sr-only">{site.title}</h1>
      <section
        aria-label="Introduction"
        className="text-[15px] leading-relaxed text-ink/80"
      >
        <p className="mb-6">
          <strong className="font-semibold text-white">
            A Pattern Language for AI Agents
          </strong>{" "}
          is a movement of engineers who
          spot recurring problems in building agents and harnesses, and
          shape solutions others can reuse.
        </p>
        <p>
          Every pattern takes several iterations to get right, so every
          discussion, proposal, or suggestion counts.{" "}
          <a
            href="https://discord.gg/xuH9DwWQqx"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            Join Discord
          </a>
          .
        </p>
      </section>

      <div className="flex flex-col gap-8">
        <section
          id="patterns"
          className="scroll-mt-10"
          aria-labelledby="patterns-heading"
        >
          <SectionLabel id="patterns-heading" index="01">
            Design Patterns
          </SectionLabel>
          <p className="mt-3 text-[13px] text-muted italic">
            A growing collection of{" "}
            <Link
              href="/patterns"
              className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              design patterns
            </Link>{" "}
            for AI systems.
          </p>
        </section>

        <section
          id="glossary"
          className="scroll-mt-10 border-t border-line pt-8"
          aria-labelledby="glossary-heading"
        >
          <SectionLabel id="glossary-heading" index="02">
            Agent Glossary
          </SectionLabel>
          <p className="mt-3 text-[13px] text-muted italic">
            A growing collection of concise explanations for the{" "}
            <Link
              href="/agent-glossary"
              className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              concepts behind AI agents
            </Link>
            .
          </p>
        </section>

        {getPinnedPosts().map((post) => (
          <section
            key={post.slug}
            id={post.slug}
            className="scroll-mt-10 border-t border-line pt-8"
            aria-label={post.title}
          >
            <PinnedPostCard post={post} />
          </section>
        ))}
      </div>

      <DiscordCommunity />

      <section
        id="newsletter"
        className="scroll-mt-10 border-t border-line pt-10"
        aria-labelledby="newsletter-heading"
      >
        <SectionLabel id="newsletter-heading" index="03">
          Newsletter
        </SectionLabel>
        <p className="mt-3 text-[13px] text-muted italic">
          Get new glossary entries and AI system patterns in your inbox.
        </p>
        <NewsletterForm />
      </section>

      <SiteFooter />
    </div>
  );
}
