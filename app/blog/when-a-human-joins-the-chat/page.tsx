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
import { CodeBlock } from "@/components/code-block";

const post = posts.find((item) => item.slug === "when-a-human-joins-the-chat")!;
const TITLE = post.title;
const DESCRIPTION = post.description;
const canonical = post.href;
const imageUrl = post.image;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";

function InlineCode({ children }: { children: React.ReactNode }) {
  return <code className="font-mono text-[13px] text-ink">{children}</code>;
}

function SectionHeading({
  id,
  children,
  className = "mt-14",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`${className} font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white`}
    >
      {children}
    </h2>
  );
}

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
        width: 1200,
        height: 630,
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

export default function WhenAHumanJoinsTheChat() {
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
            Our AI agent sells imported cars on WhatsApp.
          </p>
          <p className="mt-4">
            It searches the listings. Checks if a car is still for sale. Prices the transport.
          </p>
          <p className="mt-4">
            When a deal gets serious, a salesperson jumps into the chat.
          </p>
          <p className="mt-4">
            And that&apos;s where it gets tricky. Now two of them are talking to one customer. <span className="text-ink">What should the agent do?</span>
          </p>
          <p className="mt-4">
            We got it wrong twice. Here&apos;s what we learned.
          </p>
          <SectionHeading id="try-1">Try 1: the agent goes silent</SectionHeading>
          <p className="mt-4">
            When the salesperson replied, the agent paused.
          </p>
          <p className="mt-4">
            Sounds clean.
          </p>
          <p className="mt-4">
            Until the salesperson moved on. Nobody turned the agent back on. The customer came back the next evening with a question, and got nothing.
          </p>
          <p className="mt-4">
            The client&apos;s new rule: <span className="text-ink">the agent is never off</span>.
          </p>
          <SectionHeading id="try-2">Try 2: the agent waits</SectionHeading>
          <p className="mt-4">
            So the agent stopped pausing. While the salesperson is writing, it waits. Once they&apos;ve been quiet for 10 minutes, it answers, unless they already did.
          </p>
          <p className="mt-4">
            No more dead chats.
          </p>
          <p className="mt-4">
            But now the customer waits 10 minutes for an answer the agent had in 8 seconds. And the salesperson never sees what the agent was about to say.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/when-a-human-joins-the-chat/three-ways.png"
              alt="Three ways to handle a human in the chat. Pause: the bot is off until someone turns it on. Wait: the bot answers once the team has been quiet for 10 minutes, so the customer waits. Draft: the bot writes now, and the team sends it, edits it or drops it."
              width={2400}
              height={1350}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <SectionHeading id="try-3">Try 3: the agent writes, the salesperson decides</SectionHeading>
          <p className="mt-4">
            Both tries mixed up 2 questions:
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 marker:text-muted">
            <li>What should we say?</li>
            <li>Should we send it now?</li>
          </ol>
          <p className="mt-4">
            The model is great at the first one. The second has nothing to do with language. It depends on who else is in the chat.
          </p>
          <p className="mt-4">
            So we split them.
          </p>
          <p className="mt-4">
            The agent writes its reply instantly. If a salesperson is in the chat, the reply doesn&apos;t go out. It lands in their inbox as a draft, with 3 buttons:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li><span className="text-ink">Send</span></li>
            <li><span className="text-ink">Edit</span></li>
            <li><span className="text-ink">Discard</span></li>
          </ul>
          <p className="mt-4">
            Nobody touches it? It goes out on its own after 10 quiet minutes.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/when-a-human-joins-the-chat/draft.png"
              alt="The team gets a draft, not a silence. A customer asks if the Golf is still available; the agent's reply waits as a draft with Send, Edit and Discard buttons, or sends itself after 10 quiet minutes."
              width={2400}
              height={1350}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <SectionHeading id="rules">2 rules that keep it clean</SectionHeading>
          <ol className="mt-4 list-decimal space-y-2 pl-5 marker:text-muted">
            <li>The customer writes again? A fresh draft replaces the old one.</li>
            <li>The salesperson answers themselves? The draft is dropped.</li>
          </ol>
          <p className="mt-4">
            The customer never gets two answers.
          </p>
          <p className="mt-4">
            And never zero.
          </p>
          <SectionHeading id="gearbox">We named it Gearbox</SectionHeading>
          <p className="mt-4">
            You can build this 100 ways. A drafts table and a timer would do.
          </p>
          <p className="mt-4">
            But we kept seeing the same shape in different agents. So we named it: <Link href="/design-patterns/gearbox" className={textLink}>Gearbox</Link>.
          </p>
          <p className="mt-4">
            <span className="text-ink">The agent keeps working. The harness decides when its next step runs.</span>
          </p>
          <p className="mt-4">
            The model doesn&apos;t change. The prompt doesn&apos;t change. Only the gear does. This agent has 2:
          </p>
          <CodeBlock>
            {`// alone: every reply goes out
const CRUISE = { type: "cruise_control" }

// a human is in the chat: stop right before the reply is sent
const SUPERVISED = { type: "conditional", stopAt: { type: "tool", name: "send_reply" } }`}
          </CodeBlock>
          <p className="mt-4">
            Every conversation has one loop. The reply is a step on it: <InlineCode>send_reply</InlineCode>.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>In cruise, the step runs.</li>
            <li>In supervised, the loop stops right before it. The step waits as a draft.</li>
            <li>When the salesperson clicks Send, or 10 minutes pass, the loop moves one step and shifts back to cruise.</li>
          </ul>
          <p className="mt-4">
            We run it on <a href="https://github.com/jigjoy-ai/mozaik-agent" target="_blank" rel="noopener noreferrer" className={textLink}>Mozaik Processor</a>, an Agent Processor for controlling, executing, and recovering AI agent loops.
          </p>
          <SectionHeading id="next">What&apos;s next</SectionHeading>
          <p className="mt-4">
            Built and tested. Going live next.
          </p>
          <p className="mt-4">
            We&apos;ll share 2 numbers:
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 marker:text-muted">
            <li>How fast customers get an answer while a salesperson is in the chat.</li>
            <li>How often the draft goes out untouched.</li>
          </ol>
          <SectionHeading id="lessons">3 lessons</SectionHeading>
          <ol className="mt-4 list-decimal space-y-2 pl-5 marker:text-muted">
            <li>Never let &quot;off&quot; be a state your agent can get stuck in.</li>
            <li>Writing and sending are 2 different decisions. Let the model write. Let the harness decide when.</li>
            <li>Show humans the draft. Approving is faster than writing.</li>
          </ol>
          <p className="mt-4">
            In <Link href="/blog/steer-before-dont-censor-after" className={textLink}>the previous post</Link>, the harness steered <span className="text-ink">what</span> the agent says. This one decides <span className="text-ink">when</span>.
          </p>
        </div>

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
