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

const post = posts.find(
  (item) => item.slug === "applying-domain-driven-design-to-agent-collaboration",
)!;
const TITLE = post.title;
const DESCRIPTION = post.description;
const canonical = post.href;
const imageUrl = post.image;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";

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

export default function ApplyingDomainDrivenDesignToAgentCollaboration() {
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
            In the past few years, I have built software architecture on various
            projects. Before starting my own startup. I led 30 engineers
            building the initial backend architecture for the product, which
            helps marketers build mini games to collect leads.
          </p>

          <p className="mt-4">
            At the time I resigned, I had zero knowledge about marketers and
            domain we were working, dispite that I led development and made
            decisions.
          </p>

          <p className="mt-4">
            Over time, my understanding of what software development is was
            evolving. And that affected how I approached building products.
          </p>

          <p className="mt-4">
            One of my main, I would say misunderstanding was, that microservices
            are purely a technical thing.
          </p>

          <p className="mt-4">
            We can often hear from business gurus that microservices are
            overengineering, and we shouldn’t care about this in early stages.
            But I think they are super important to understand no matter what
            stage the product is.
          </p>

          <p className="mt-4">
            My first experience with building microservice architecture for
            production was for this no-code platform for marketers.
          </p>

          <p className="mt-4">
            Since I didn’t invest myself in understanding the domain, I split
            the services randomly, and after we launched the MVP, we faced
            several issues due to the bad architecture design.
          </p>

          <p className="mt-4">
            Some services have no meaning or logic, producing bottlenecks. New
            limitations surfaced when new feature requests arrived. But it was
            too late for changes; the solution became hard to maintain and
            extend.
          </p>

          <SectionHeading id="the-big-blue-book">The Big Blue Book</SectionHeading>

          <figure className="my-8">
            <Image
              src="/blog/applying-domain-driven-design-to-agent-collaboration/domain-driven-design.png"
              alt="Line drawing of the cover of Domain-Driven Design by Eric Evans"
              width={1120}
              height={1512}
              className="mx-auto h-auto w-full max-w-sm rounded-lg"
            />
          </figure>

          <p className="mt-4">
            When I started my own startup. I didn’t want to make the same
            mistakes. So somewhere I heard that Domain-Driven Design can help me
            better understand how to make boundaries for microservices. So I
            found book by Eric Evans, as wanted to read it as fast as possible,
            since it was my way to read the books. But after 20 pages, forcing
            myself to read it fast, I noticed that this is kind of a different
            book, and it deserves a different approach.
          </p>

          <p className="mt-4">
            I started reading it from the beginning, and after that I read it a
            few more times.
          </p>

          <p className="mt-4">
            But why is this book so special? I would say because it goes beyond
            programming itself. It teaches people how to detect what is worth
            building and how to create coherent language for the problem you are
            trying to solve. So the book helps you obtain product management
            skills and marketing skills needed to differentiate in the market.
          </p>

          <p className="mt-4">
            But it’s achievable only if you master the techniques for writing
            clean and extendable code.
          </p>

          <SectionHeading id="vibecoding-platform">
            Vibecoding Platform
          </SectionHeading>

          <p className="mt-4">
            One of the first platforms I built in my startup journey was the
            vibe coding platform. I started applying Domain-Driven Design while
            building it.
          </p>

          <p className="mt-4">
            Using it, non-technical people could create software with natural
            language, and the system deploys it on cloud infrastructure.
          </p>

          <figure className="my-8">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/blog/applying-domain-driven-design-to-agent-collaboration/ai-driven-development-poster.jpg"
              width={1920}
              height={1080}
              className="h-auto w-full rounded-lg"
            >
              <source
                src="/blog/applying-domain-driven-design-to-agent-collaboration/ai-driven-development.mp4"
                type="video/mp4"
              />
            </video>
          </figure>

          <p className="mt-4">
            Several startups, like Lovable and Bolt.new, entered this space
            before us, and it was hard to compete with them. And we decided to
            make a pivot. But decision mostly come from lack of the connection
            with the persona from which we were building solution.
          </p>

          <p className="mt-4">
            I figured out that I am not passionate enough about solving problems
            for non-technical people, so we decided to do what we are passionate
            about. And it’s about building tools and frameworks for developers.
          </p>

          <SectionHeading id="bounded-contexts">Bounded Contexts</SectionHeading>

          <p className="mt-4">
            But let’s take a look at the architecture I built this time. When
            applying domain-driven design, one of the first things you need to
            detect are bounded contexts. Those are the contexts in which
            language is coherent and has meaning.
          </p>

          <p className="mt-4">
            In our case, we detected multiple bounded contexts: project
            management, AI coding, version control, account and billing,
            observability, and project deployment.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/applying-domain-driven-design-to-agent-collaboration/bounded-contexts.png"
              alt="Bounded contexts around AI coding: project planning, version control, account and billing, observability, and project deployment"
              width={1680}
              height={910}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            Why is it so important to make these boundaries? Because when
            contexts intermingle, synonyms produce confusion and hallucinations.
            And this is one big reason why LLMs produce hallucinations, because
            they are fed with data from all domains the internet holds
            information.
          </p>

          <p className="mt-4">
            For example, Project Managers understand better project mangment
            service, they understand better this language, than coding itself.
            And when they say project, they probably means on Jira or Linear,
            while developers when say project they probably means on something
            like React project, Node.js project, or whatever language they use.
            Due to this, having those two contexts intermingle in a monolith
            will produce confusion.
          </p>

          <SectionHeading id="domain-distillation">
            Domain Distillation
          </SectionHeading>

          <p className="mt-4">
            This process of detecting bounded contexts and grouping them into
            domains and sub-domains is part of domain distillation.
          </p>

          <p className="mt-4">
            And it helps us to detect what the core domain we are working on.
            The core domain is the domain where we need to put the most design
            effort in order to win. Here we need to excel, and there should be
            our unfair advantage.
          </p>

          <p className="mt-4">
            In the case of the vibe coding platform, this is the “AI coding”
            domain. So we decided to put all design efforts here. It’s important
            to split it into a separate microservice from the others to avoid
            pollution of the core domain.
          </p>

          <SectionHeading id="multi-agent-collaboration">
            Multi-agent collaboration
          </SectionHeading>

          <p className="mt-4">
            While we were building the vibe coding platform, we were using
            popular frameworks for orchestrating AI agents, and very soon we hit
            the wall with them.
          </p>

          <p className="mt-4">
            Using them, developers need to provide sequential workflows either
            in a chain or a graph, and that leads to several limitations.
            Complex workflows are hard to model, and anything that goes beyond
            pre-defined workflows would lead to errors in the system. Also, the
            time for doing complex tasks is necessarily long since one agent
            needs to wait for another agent to finish a job in order to start
            working.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/applying-domain-driven-design-to-agent-collaboration/mozaik.png"
              alt="Mozaik: stop hardcoding agent collaboration, with download and npm badges"
              width={1680}
              height={938}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            So we started building Mozaik - a TypeScript framework for
            concurrent AI agents. Instead of putting agents into sequential
            workflows, agents can now exchange messages and adapt to new
            circumstances, producing intelligent workflows to solve the task
            they get from the user.
          </p>

          <SectionHeading id="splitting-mozaiks-modular-monolith-into-microservices">
            Splitting Mozaik’s Modular Monolith into Microservices
          </SectionHeading>

          <p className="mt-4">
            After we launched Mozaik, very soon we figured out that its users
            want to connect their existing coding agents into the network and
            orchestrate multiple Claude Code or Codex sessions.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/applying-domain-driven-design-to-agent-collaboration/mozaik-runtime.png"
              alt="The original Mozaik runtime splits into Mozaik Processor for loops and breakpoints and Mozaik Network for messaging across machines"
              width={1680}
              height={686}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            So we decided to enable this and split our runtime into two parts:
            Mozaik Processor and Mozaik Network. Using it, developers can connect
            agents even from different machines and enable them to act together.
          </p>

          <p className="mt-4">
            And we started developing both independently, looking for
            opportunities domain distillation brings to us.
          </p>

          <SectionHeading id="listen-to-domain-experts">
            Listen To Domain Experts
          </SectionHeading>

          <p className="mt-4">
            Another tip from The Big Blue Book is listening to domain experts.
            By listening to people in your domain, you can detect hidden
            processes and make them explicit.
          </p>

          <p className="mt-4">
            When we start building software for some domain, we often don’t
            detect important concepts, but only surface-level entities and value
            objects and their relations.
          </p>

          <p className="mt-4">
            For example, when we started building Mozaik, the first thing I
            modeled was entities like agent, model, inference request, and LLM
            gateway. But if you carefully listen to what industry experts are
            talking about, you may notice these terms: human-in-the-loop, agent
            loop, loop handoff, loop engineering…
          </p>

          <figure className="my-8">
            <Image
              src="/blog/applying-domain-driven-design-to-agent-collaboration/listen-to-domain-experts.png"
              alt="Listen To Domain Experts: human-in-the-loop, agent loop, loop engineering, and loop handoff"
              width={1680}
              height={938}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            So if we pay attention to wording, we can notice that the Loop is an
            important process. If we model such a process, we can better
            manipulate it, and we can support all previously mentioned patterns
            easily.
          </p>

          <p className="mt-4">
            So we modeled the Loop and started thinking about that more
            intensively.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/applying-domain-driven-design-to-agent-collaboration/loop.png"
              alt="Loop class with a goal, assignee, state, a pending instruction, and completed instructions"
              width={1024}
              height={409}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            Visual representation of the agent loop emphasizes the importance of
            two checkpoints: inference request and tool call.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/applying-domain-driven-design-to-agent-collaboration/agent-loop.png"
              alt="Agent loop: context preparation leads to an inference request, which either ends as a model answer or calls a tool that points back to the inference request"
              width={1680}
              height={462}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            Everything happens around these two checkpoints. If we want to
            enable human-in-the-loop, we need to delegate tool calls to humans
            for review. If something bad happens during this process, it would
            be great if we could undo the last operation and continue from there
            or persist our loop and continue later.
          </p>

          <SectionHeading id="version-control-for-ai-agents">
            Version Control for AI agents
          </SectionHeading>

          <p className="mt-4">
            These learnings help us detect a new subdomain: version control for
            AI agents. It can lead to massive opportunity and a new market
            itself.
          </p>

          <p className="mt-4">
            So we quickly used this learning to develop{" "}
            <a
              href="https://hronika.io"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Hronika
            </a>{" "}
            - an SDK and API that helps other developers build a harness to
            persist agent loops, continue later, and undo when context becomes
            messy or too long.
          </p>

          <p className="mt-4">
            Currently, Hronika supports version control over the agent’s
            execution process. In the next months, we will try to discover how
            to capture the agent’s state, its memory, and sandbox. If you are a
            developer, which building agents over API I would be super happy to
            help you integrate{" "}
            <a
              href="https://hronika.io"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              hronika
            </a>{" "}
            and let’s together discover where this can lead.
          </p>

          <p className="mt-4">
            One of the main promise of Domain-Driven Design is that as
            understanding of the domain is accumulated, we can better model it,
            and at some point it will lead to a breakthrough.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/applying-domain-driven-design-to-agent-collaboration/breakthrough.png"
              alt="A chart of refactoring over time: a concept contour slowly emerging in small steps, then a breakthrough when a new concept is realized"
              width={1680}
              height={1050}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            And that’s the beauty of software development. We are playing with
            the language, detecting core concepts and processes, and trying to
            introduce a new one that will open up new possibilities.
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
