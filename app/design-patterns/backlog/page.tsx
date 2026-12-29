import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { CodeBlock } from "@/components/code-block";
import { EmergingTag } from "@/components/emerging-tag";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { RelatedLinks } from "@/components/related-links";
import { SiteFooter } from "@/components/site-footer";
import { patterns } from "@/data/patterns";
import { site } from "@/lib/site";
import { FavoriteQuote } from "@/components/favorite-quote";

const entry = patterns.find((item) => item.slug === "backlog")!;
const TITLE = entry.name;
const DESCRIPTION = entry.summary;
const canonical = entry.href;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";
const thumbnailUrl = "/design-patterns/backlog/thumbnail.png";
const ogImageUrl = "/design-patterns/backlog/thumbnail-og.png";
const thumbnailAlt =
  "An agent loop of inference and tool calls starts working on an instruction. The Loop Backlog shows the edit_file tool call in progress and the finished instructions under done.";
const inProgressImageUrl = "/design-patterns/backlog/in-progress.png";
const inProgressImageAlt =
  "The agent starts working on an instruction. The instruction in progress then runs as an inference or a tool call.";
const classDiagramUrl = "/design-patterns/backlog/class-diagram.png";
const classDiagramAlt =
  "Class diagram of the Backlog pattern. Harness reads and writes Loop and runs Instruction. Loop has inProgress and done, with startWorking(instruction) and finish(result), and contains Instruction. Instruction holds its parameters and result and has run(). Inference and ToolCall extend Instruction.";
const sequenceDiagramUrl = "/design-patterns/backlog/sequence-diagram.png";
const sequenceDiagramAlt =
  "Sequence diagram of one step. The harness starts working on an instruction. Before anything runs, anyone can read, hold or hand off the instruction in progress. The harness then runs the instruction and finishes it with the result.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "backlog pattern",
    "loop backlog",
    "agent loop",
    "human in the loop",
    "loop handoff",
    "AI agents",
    "Mozaik Processor",
    "design patterns for AI agents",
    "pattern language for AI agents",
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
        url: ogImageUrl,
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
        url: ogImageUrl,
        alt: thumbnailAlt,
      },
    ],
  },
};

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

function InlineCode({ children }: { children: React.ReactNode }) {
  return <code className="font-mono text-[13px] text-ink">{children}</code>;
}

function Table({
  head,
  rows,
}: {
  head: [string, string];
  rows: [React.ReactNode, React.ReactNode][];
}) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[32rem] border-collapse text-left">
        <thead>
          <tr className="border-b border-line font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <th scope="col" className="py-3 pr-4 font-normal">
              {head[0]}
            </th>
            <th scope="col" className="py-3 font-normal">
              {head[1]}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, description], index) => (
            <tr key={index} className="border-b border-line align-top">
              <th scope="row" className="py-3 pr-4 font-bold text-ink">
                {name}
              </th>
              <td className="py-3">{description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function BacklogPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: TITLE,
          alternativeHeadline: "Loop Backlog",
          description: DESCRIPTION,
          url: `${site.url}${canonical}`,
          author: {
            "@type": "Person",
            name: site.author.name,
            url: site.author.url,
          },
          image: `${site.url}${ogImageUrl}`,
          isPartOf: `${site.url}/patterns`,
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            { label: "Patterns", href: "/patterns" },
            { label: TITLE, href: canonical },
          ]}
        />
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <EmergingTag className="mt-4" />
        <p className="mt-6 text-[13px] text-muted italic">
          Also known as Loop Backlog. A collaboration pattern that keeps an
          agent&apos;s instructions in a shared backlog, so people and other
          agents can see them, steer them, or take them over.
        </p>

        <figure className="mt-10">
          <Image
            src={thumbnailUrl}
            alt={thumbnailAlt}
            width={1680}
            height={462}
            priority
            className="h-auto w-full rounded-lg"
          />
        </figure>

        <div className="mt-10 text-[15px] leading-relaxed text-ink/80">
          <SectionHeading id="intent" className="mt-0">
            Intent
          </SectionHeading>
          <p className="mt-4">
            Keep the agent&apos;s instructions in a backlog: the one in
            progress and the ones that are done. The loop becomes data the rest
            of the system can read, hold or hand off, separate from the code
            that runs each instruction.
          </p>

          <SectionHeading id="problem">Problem</SectionHeading>
          <p className="mt-4">
            In most agents the loop is just a <InlineCode>while</InlineCode>{" "}
            loop. The model answers, the tool runs, the model answers again.
            The loop exists only while that code is running.
          </p>
          <p className="mt-4">
            So there is nothing to point at. A person can&apos;t look at the
            tool call the agent is about to make. Another agent can&apos;t take
            over halfway. If the process stops, the step the model already
            chose is gone.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              How can the loop exist as something the system can see and work
              with, not only as code that runs?
            </span>
          </p>

          <SectionHeading id="solution">Solution</SectionHeading>
          <p className="mt-4">
            Give the loop a backlog, like a team keeps for its work. The{" "}
            <span className="text-ink">Loop</span> holds the instruction{" "}
            <span className="text-ink">in progress</span> and the list of
            instructions that are <span className="text-ink">done</span>, each
            with its result.
          </p>
          <p className="mt-4">Each instruction moves through the backlog:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Start working.</span> The instruction
              becomes the one in progress. Nothing runs yet.
            </li>
            <li>
              <span className="text-ink">Run.</span> The instruction runs
              itself: an inference calls the model, a tool call calls a tool.
            </li>
            <li>
              <span className="text-ink">Finish.</span> Record the result and
              move the instruction to done.
            </li>
          </ul>
          <figure className="my-8">
            <Image
              src={inProgressImageUrl}
              alt={inProgressImageAlt}
              width={1680}
              height={420}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            Between starting and running, the instruction in progress just
            sits there as data. That gap is where loop engineering happens: a
            person can approve it, another agent can take the loop over, or a{" "}
            <Link href="/design-patterns/gearbox" className={textLink}>
              Gearbox
            </Link>{" "}
            can decide whether it runs now or waits.
          </p>
          <p className="mt-4">
            The backlog can grow. A todo list would let the agent keep the
            instructions it plans to run next, the same way a team plans its
            work.
          </p>

          <SectionHeading id="structure">Structure</SectionHeading>
          <figure className="my-8">
            <Image
              src={classDiagramUrl}
              alt={classDiagramAlt}
              width={1680}
              height={1336}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <SectionHeading id="participants">Participants</SectionHeading>
          <Table
            head={["Participant", "Responsibility"]}
            rows={[
              [
                "Loop",
                "Keeps the backlog: the instruction in progress and the instructions that are done. Allows only one instruction in progress at a time.",
              ],
              [
                "Instruction",
                "One instruction: its parameters and, once it has run, its result. It knows how to run itself through run().",
              ],
              [
                "Inference, ToolCall",
                "The two kinds of instruction. Inference calls the model and ToolCall calls a tool.",
              ],
              [
                "Harness",
                "Moves each instruction through start working, run and finish.",
              ],
            ]}
          />

          <SectionHeading id="collaborations">Collaborations</SectionHeading>
          <p className="mt-4">
            The harness starts working on the next instruction. Until it runs,
            anyone can read it. When it runs, the harness finishes it with the
            result.
          </p>
          <figure className="my-8">
            <Image
              src={sequenceDiagramUrl}
              alt={sequenceDiagramAlt}
              width={1680}
              height={696}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <SectionHeading id="implementation">Implementation</SectionHeading>
          <p className="mt-4">
            An instruction holds its parameters and its result, and knows how
            to run.
          </p>
          <CodeBlock>
            {`abstract class Instruction<Params = unknown, Result = unknown> {
  readonly parameters: Params
  result?: Result

  constructor(parameters: Params) {
    this.parameters = parameters
  }

  abstract run(): Promise<Result>
}

class Inference extends Instruction<InferenceParams, InferenceResult> {
  async run() { /* calls the model */ }
}

class ToolCall extends Instruction<ToolCallParams, ToolCallResult> {
  async run() { /* calls a tool */ }
}`}
          </CodeBlock>
          <p className="mt-4">The Loop keeps the backlog.</p>
          <CodeBlock>
            {`class Loop {
  inProgress?: Instruction
  done: Instruction[] = []

  startWorking(instruction: Instruction) {
    if (this.inProgress) throw new Error("Another instruction is in progress")
    this.inProgress = instruction
  }

  finish(result: unknown) {
    const instruction = this.inProgress
    if (!instruction) throw new Error("No instruction is in progress")
    instruction.result = result
    this.done.push(instruction)
    this.inProgress = undefined
  }
}`}
          </CodeBlock>

          <SectionHeading id="example">Example</SectionHeading>
          <p className="mt-4">
            The model asks to edit <InlineCode>config.json</InlineCode>. The
            harness starts working on that tool call.
          </p>
          <CodeBlock>
            {`const editConfig = new ToolCall({ name: "edit_file", args: { path: "config.json" } })

loop.startWorking(editConfig)

// Nothing has run yet. Anyone can read it:
loop.inProgress // the edit_file call`}
          </CodeBlock>
          <p className="mt-4">When it is time, the harness runs it and finishes it.</p>
          <CodeBlock>
            {`const result = await editConfig.run()

loop.finish(result)
loop.done.at(-1) // the edit_file call, with its result`}
          </CodeBlock>

          <SectionHeading id="consequences">Consequences</SectionHeading>
          <p className="mt-4">
            The loop becomes something you can look at and pass around.
            Approvals, handoffs, pausing and stepping can be built on top of the
            backlog without touching the code that calls the model or the tools.
          </p>
          <p className="mt-4">
            The harness must keep the backlog consistent: one instruction in
            progress at a time, and a plan for an instruction that started but
            never finished. If two parties can work on the same Loop, they need
            to agree on who goes next.
          </p>

          <SectionHeading id="applicability">Applicability</SectionHeading>
          <p className="mt-4">
            Use Backlog when something other than the loop itself needs to see
            or steer it: a person approving instructions, a debugger, another
            agent taking over, or a process that must resume after a restart. A
            short agent that always runs straight through doesn&apos;t need it.
          </p>

          <SectionHeading id="related-patterns">Related patterns</SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Human-in-the-Loop (HITL).</span> A
              person reviews the instruction in progress and approves or changes
              it before it runs.
            </li>
            <li>
              <span className="text-ink">Loop Handoff.</span> Another agent or a
              person takes over the Loop. The backlog shows them what is in
              progress and what is already done.
            </li>
            <li>
              <span className="text-ink">
                <Link href="/design-patterns/gearbox" className={textLink}>
                  Gearbox
                </Link>
                .
              </span>{" "}
              Builds on the backlog. Backlog holds the instruction in progress,
              and Gearbox decides when it runs. The two work as a pair, and{" "}
              <a
                href="https://github.com/jigjoy-ai/mozaik"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Mozaik Processor
              </a>{" "}
              uses both.
            </li>
          </ul>

          <SectionHeading id="conclusion">Conclusion</SectionHeading>
          <p className="mt-4">
            An agent loop usually lives only inside the code that runs it.
            Backlog gives it a place, like a team&apos;s backlog: what is in
            progress now and what is already done.
          </p>
          <p className="mt-4">
            Once the loop can be seen, it can be shared. A person can check the
            next instruction, another agent can take over, and a Gearbox can
            decide when the loop moves. All of it works without changing how the
            model or the tools are called.
          </p>

          <SectionHeading id="sources">References</SectionHeading>
          <p className="mt-4">
            <a
              href="https://github.com/jigjoy-ai/mozaik"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Mozaik Processor
            </a>{" "}
            models the loop this way. Backlog was first published on this site
            as the Loop Breakpoint pattern.
          </p>
        </div>

        <RelatedLinks pattern="backlog" />

        <p className="mt-16">
          <Link href="/patterns" className={`text-[15px] ${textLink}`}>
            Back to patterns
          </Link>
        </p>

        <FavoriteQuote />
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
