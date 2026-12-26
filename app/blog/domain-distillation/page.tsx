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

const post = posts.find((item) => item.slug === "domain-distillation")!;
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

export default function DomainDistillation() {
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
            When we started building Mozaik, our goal was simple:{" "}
            <span className="text-ink">
              enable multiple AI agents to work concurrently, communicate, and
              collaborate toward a shared goal.
            </span>
          </p>

          <p className="mt-4">
            We built a runtime where agents could execute independently,
            exchange messages, share state, and react to one another.
          </p>

          <p className="mt-4">
            It worked. Developers started building systems with multiple agents
            solving problems together.
          </p>

          <p className="mt-4">
            But as we introduced more use cases, we began questioning some of
            our original design decisions.
          </p>

          <p className="mt-4">
            We realized that several concepts we initially considered
            fundamental weren&apos;t actually the most important ones.
          </p>

          <p className="mt-4">
            This is a story about <span className="text-ink">domain distillation</span>: how we
            gradually discovered the essential concepts behind AI agent
            execution and collaboration, and how those discoveries changed
            Mozaik&apos;s architecture.
          </p>

          <SectionHeading id="we-started-with-a-monolith">We started with a monolith</SectionHeading>

          <p className="mt-4">
            The first version of Mozaik was a monolithic runtime for concurrent
            AI agents.
          </p>

          <p className="mt-4">
            It handled agent execution, communication, state management, and
            coordination in one framework.
          </p>

          <p className="mt-4">
            This was a good starting point. It allowed us to experiment with
            multi-agent collaboration without worrying too much about
            architectural boundaries.
          </p>

          <p className="mt-4">
            Our initial mental model was straightforward: an agent is a state
            machine.
          </p>

          <p className="mt-4">
            An agent could be waiting for inference, executing a tool,
            processing a result, or completing its task.
          </p>

          <p className="mt-4">We modeled these states explicitly:</p>

          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <InlineCode>idle</InlineCode>
            </li>
            <li>
              <InlineCode>awaiting_inference</InlineCode>
            </li>
            <li>
              <InlineCode>awaiting_tool_output</InlineCode>
            </li>
            <li>
              <InlineCode>stopped</InlineCode>
            </li>
            <li>
              <InlineCode>completed</InlineCode>
            </li>
          </ul>

          <p className="mt-4">
            Transitions between states determined what happened next.
          </p>

          <p className="mt-4">
            This approach made sense. State machines are a familiar way to
            model complex execution flows.
          </p>

          <p className="mt-4">
            But gradually, we noticed something interesting.
          </p>

          <p className="mt-4">
            <span className="text-ink">
              The states themselves weren&apos;t as important as we initially
              thought.
            </span>
          </p>

          <p className="mt-4">
            Developers didn&apos;t necessarily care whether an agent was in{" "}
            <InlineCode>awaiting_inference</InlineCode> or{" "}
            <InlineCode>awaiting_tool_output</InlineCode>.
          </p>

          <p className="mt-4">
            They cared about something more fundamental: what the agent was
            about to do, and whether they could influence that decision.
          </p>

          <p className="mt-4">
            That observation led us to rethink the execution model.
          </p>

          <SectionHeading id="from-state-machines-to-loop-breakpoints">From state machines to Loop Breakpoints</SectionHeading>

          <p className="mt-4">Consider what an AI agent actually does.</p>

          <p className="mt-4">
            It requests an inference from a language model, interprets the
            response, potentially executes a tool, and repeats.
          </p>

          <p className="mt-4">
            The interesting part isn&apos;t necessarily the state transition.
          </p>

          <p className="mt-4">
            It&apos;s the moment between{" "}
            <span className="text-ink">deciding what to do and actually doing it</span>.
          </p>

          <p className="mt-4">
            What if developers could inspect and manipulate that moment?
          </p>

          <p className="mt-4">For example:</p>

          <p className="mt-4">
            An agent wants to modify a file. Before executing the operation,
            another agent reports that the same file has changed.
          </p>

          <p className="mt-4">
            Should the first agent continue with its original plan?
          </p>

          <p className="mt-4">Probably not.</p>

          <p className="mt-4">
            Or imagine an agent preparing to execute a destructive database
            operation. The application should have an opportunity to inspect
            the operation and request human approval.
          </p>

          <p className="mt-4">
            We needed an execution model where these decisions could be made
            dynamically, rather than encoded into a fixed sequence of states.
          </p>

          <p className="mt-4">
            That&apos;s how we arrived at the{" "}
            <span className="text-ink">Loop Breakpoint Pattern</span>.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/domain-distillation/state-machine-to-loop-breakpoint.png"
              alt="Before, an agent moves through an inference state, a tool call state, and the next state. After, a pending instruction reaches a breakpoint where it can be inspected, modified, or decided, then executed or left waiting."
              width={1680}
              height={840}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            Instead of making the state machine the central abstraction, we
            explicitly modeled the agent&apos;s loop and its pending
            instructions.
          </p>

          <p className="mt-4">
            An instruction could represent an inference request or a tool call.
          </p>

          <p className="mt-4">
            Before executing an instruction, the loop exposes a breakpoint.
          </p>

          <p className="mt-4">
            The application can inspect the instruction, modify its parameters,
            provide a result, or decide when execution should continue.
          </p>

          <p className="mt-4">
            This might sound like a small architectural change, but it
            fundamentally changes how developers interact with an agent.
          </p>

          <p className="mt-4">
            <span className="text-ink">
              Instead of only observing what an agent is doing, developers can
              control how its execution advances.
            </span>
          </p>

          <p className="mt-4">
            More importantly, the loop&apos;s data is separated from its
            execution.
          </p>

          <p className="mt-4">
            This means we can inspect it, test it, persist it, or resume it
            later without coupling the representation of the loop to the
            mechanics of executing it.
          </p>

          <p className="mt-4">
            The breakthrough wasn&apos;t adding more states.
          </p>

          <p className="mt-4">
            It was discovering a simpler abstraction that gave us more
            flexibility.
          </p>

          <p className="mt-4">
            We published this idea as the{" "}
            <Link href="/design-patterns/loop-breakpoint" className={textLink}>
              Loop Breakpoint design pattern
            </Link>
            .
          </p>

          <SectionHeading id="agents-need-to-react-not-just-execute">Agents need to react, not just execute</SectionHeading>

          <p className="mt-4">
            While working on agent execution, another challenge kept appearing.
          </p>

          <p className="mt-4">
            <span className="text-ink">
              How do we coordinate multiple agents when their behavior is
              unpredictable?
            </span>
          </p>

          <p className="mt-4">
            Traditional workflows often assume we know the sequence of
            operations in advance.
          </p>

          <p className="mt-4">Execute A, then B, then C.</p>

          <p className="mt-4">But multi-agent systems are different.</p>

          <p className="mt-4">
            Agents run concurrently. Their outputs are unpredictable. New
            information can arrive at any moment, sometimes invalidating
            decisions made just seconds earlier.
          </p>

          <p className="mt-4">
            Imagine two coding agents working on related features.
          </p>

          <p className="mt-4">
            One agent discovers that an API contract needs to change. The other
            agent is already implementing code against the original contract.
          </p>

          <p className="mt-4">
            Without coordination, they might continue working independently and
            create incompatible changes.
          </p>

          <p className="mt-4">
            We need the second agent to react to the new information,
            potentially pause its current execution, and reconsider its next
            step.
          </p>

          <p className="mt-4">
            This led us to another important domain concept:{" "}
            <span className="text-ink">rules</span>.
          </p>

          <p className="mt-4">
            We introduced a Rule Engine where developers can define how a
            multi-agent system should react to events.
          </p>

          <p className="mt-4">
            Instead of hardcoding every possible workflow, developers can
            describe conditions and the actions that should follow.
          </p>

          <p className="mt-4">
            An event might be a message from another agent, a tool result, or a
            change in shared state.
          </p>

          <p className="mt-4">
            A rule evaluates the event and determines how the system should
            respond.
          </p>

          <p className="mt-4">
            For example, an incoming message could cause an agent to pause,
            reconsider its task, or wait for another agent to finish.
          </p>

          <p className="mt-4">
            Rules give us a way to express collaboration behavior independently
            from individual agents.
          </p>

          <p className="mt-4">
            And combined with Loop Breakpoints, they point toward something
            powerful: a system where events can influence agent execution at
            runtime.
          </p>

          <p className="mt-4">
            We&apos;re still refining this integration. Our rule engine already
            supports reacting to events, while connecting it directly to the
            new loop model requires adapting the loop to emit events.
          </p>

          <p className="mt-4">But the underlying direction is clear.</p>

          <p className="mt-4">
            <span className="text-ink">
              Agent collaboration shouldn&apos;t require developers to predict
              and hardcode every possible interaction.
            </span>
          </p>

          <p className="mt-4">
            The system should be able to adapt as new information becomes
            available.
          </p>

          <SectionHeading id="separating-the-domain-revealed-two-different-products">Separating the domain revealed two different products</SectionHeading>

          <p className="mt-4">
            As we continued refining Mozaik, another architectural boundary
            became obvious.
          </p>

          <p className="mt-4">
            We were solving two fundamentally different problems.
          </p>

          <p className="mt-4">
            The first was about <span className="text-ink">agent execution</span>.
          </p>

          <p className="mt-4">
            How do agents reason, execute tools, maintain their loops, pause,
            resume, and respond to external decisions?
          </p>

          <p className="mt-4">
            The second was about <span className="text-ink">agent communication</span>.
          </p>

          <p className="mt-4">
            How do agents discover one another, exchange messages, and
            collaborate even when they&apos;re running on different machines?
          </p>

          <p className="mt-4">
            Initially, both responsibilities lived inside the same runtime.
          </p>

          <p className="mt-4">But they don&apos;t have to.</p>

          <p className="mt-4">
            An agent harness should be useful even when running a single agent
            on one machine.
          </p>

          <p className="mt-4">
            And communication infrastructure shouldn&apos;t need to know the
            internal implementation of each agent&apos;s reasoning loop.
          </p>

          <p className="mt-4">
            Recognizing this distinction led us to split the original runtime
            into two independent projects.
          </p>

          <p className="mt-4">
            <span className="text-ink">Mozaik Processor</span> is an Agent Processor
            for controlling, executing, and recovering AI agent loops. It
            provides the abstractions for building agents and controlling
            inference and tool execution through breakpoints.
          </p>

          <p className="mt-4">
            <span className="text-ink">Mozaik Network</span> provides communication
            infrastructure for connecting agents across machines.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/domain-distillation/distilling-the-runtime.png"
              alt="The original Mozaik runtime, which combined agent execution, communication, and coordination, splits into Mozaik Processor for loops and breakpoints and Mozaik Network for messaging and cross-machine connectivity."
              width={1680}
              height={686}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            This separation also makes the system more open.
          </p>

          <p className="mt-4">
            An agent doesn&apos;t necessarily need to be built with our processor
            to communicate through our network.
          </p>

          <p className="mt-4">
            And an agent built with our processor doesn&apos;t need a distributed
            network to be useful.
          </p>

          <p className="mt-4">
            That&apos;s an important outcome of domain distillation.
          </p>

          <p className="mt-4">
            We didn&apos;t just split a large codebase into smaller packages.
          </p>

          <p className="mt-4">
            We discovered two independent responsibilities that deserve their
            own models.
          </p>

          <SectionHeading id="from-concurrent-agents-to-connected-machines">From concurrent agents to connected machines</SectionHeading>

          <p className="mt-4">
            When we initially launched Mozaik, we were focused on concurrent
            execution.
          </p>

          <p className="mt-4">
            We wanted multiple AI agents to work together rather than execute
            sequentially inside rigid workflows.
          </p>

          <p className="mt-4">That was the right direction.</p>

          <p className="mt-4">
            But as we experimented with real applications, particularly
            software development, we realized that collaboration shouldn&apos;t
            be limited to agents running inside the same process or even the
            same machine.
          </p>

          <p className="mt-4">
            Developers already use powerful coding agents such as Claude Code
            and Codex.
          </p>

          <p className="mt-4">
            Why should these agents work in isolation?
          </p>

          <p className="mt-4">
            Why couldn&apos;t a Claude Code session on one machine communicate
            with a Codex session on another?
          </p>

          <p className="mt-4">
            Why couldn&apos;t agents notify each other about changes, coordinate
            tasks, or share important discoveries without developers manually
            copying information between terminals?
          </p>

          <p className="mt-4">
            This is what we&apos;re now building with Mozaik Network.
          </p>

          <p className="mt-4">
            We&apos;ve started connecting coding agents across machines,
            allowing Claude Code and Codex sessions to exchange messages.
          </p>

          <figure className="my-8">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/blog/domain-distillation/claude-codex-poster.jpg"
              width={1920}
              height={1080}
              className="h-auto w-full rounded-lg"
            >
              <source
                src="/blog/domain-distillation/claude-codex.mp4"
                type="video/mp4"
              />
            </video>
          </figure>

          <p className="mt-4">
            It&apos;s an extension of the same idea that motivated Mozaik from
            the beginning: agents should be able to work independently while
            collaborating toward shared goals.
          </p>

          <p className="mt-4">
            But now we&apos;re taking that idea beyond a single runtime.
          </p>

          <SectionHeading id="what-domain-distillation-taught-us">What domain distillation taught us</SectionHeading>

          <p className="mt-4">
            Looking back, the most interesting part of building Mozaik
            wasn&apos;t adding more features.
          </p>

          <p className="mt-4">
            It was questioning the concepts we had already introduced.
          </p>

          <p className="mt-4">
            We started by modeling agents as state machines. Then we realized
            that pending instructions and execution boundaries were more useful
            abstractions for controlling agent behavior.
          </p>

          <p className="mt-4">
            We started by coordinating agents directly. Then we discovered
            rules as a way to describe how a system should react to events.
          </p>

          <p className="mt-4">
            We started with a monolithic runtime. Then we recognized that agent
            execution and communication were separate domains.
          </p>

          <p className="mt-4">
            Each discovery simplified one part of the system while opening
            possibilities we hadn&apos;t originally anticipated.
          </p>

          <p className="mt-4">
            That&apos;s what I find fascinating about domain distillation.
          </p>

          <p className="mt-4">
            <span className="text-ink">
              The goal isn&apos;t to model every detail of a system. It&apos;s
              to discover the few concepts that explain its behavior and give
              developers the most freedom.
            </span>
          </p>

          <p className="mt-4">
            And those concepts don&apos;t necessarily reveal themselves at the
            beginning.
          </p>

          <p className="mt-4">
            Sometimes you have to build the wrong abstraction, experiment with
            it, and understand its limitations before discovering a better one.
          </p>

          <p className="mt-4">
            For us, that&apos;s been the journey from state machines to
            breakpoints, from predefined workflows to event-driven rules, and
            from concurrent agents inside one runtime to agents collaborating
            across machines.
          </p>

          <p className="mt-4">We&apos;re still early in this journey.</p>

          <p className="mt-4">
            But I believe these abstractions are bringing us closer to a
            foundation for building truly collaborative AI systems.
          </p>

          <p className="mt-4">
            Not agents that simply execute a predefined chain of steps, but
            agents that can communicate, react, and coordinate as their
            environment changes.
          </p>

          <p className="mt-4">
            That&apos;s the direction we&apos;re taking with Mozaik.
          </p>

          <p className="mt-4">
            <span className="text-ink">Explore the projects:</span>
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <a
                href="https://github.com/jigjoy-ai/mozaik-agent"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Mozaik Processor — An Agent Processor for controlling, executing, and recovering AI agent loops
              </a>
            </li>
            <li>
              <a
                href="https://github.com/jigjoy-ai/mozaik-network"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Mozaik Network — Communication infrastructure for AI agents
              </a>
            </li>
            <li>
              <Link href="/design-patterns/loop-breakpoint" className={textLink}>
                Loop Breakpoint Design Pattern
              </Link>
            </li>
          </ul>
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
