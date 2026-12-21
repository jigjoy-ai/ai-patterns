import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AuthorTag } from "@/components/author-tag";
import { Breadcrumb } from "@/components/breadcrumb";
import { CodeBlock } from "@/components/code-block";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { patterns } from "@/data/patterns";
import { site } from "@/lib/site";
import { FavoriteQuote } from "@/components/favorite-quote";

const entry = patterns.find((item) => item.slug === "gearbox")!;
const TITLE = entry.name;
const DESCRIPTION = entry.summary;
const canonical = entry.href;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";
const thumbnailUrl = "/design-patterns/gearbox/thumbnail.png";
const ogImageUrl = "/design-patterns/gearbox/thumbnail-og.png";
const thumbnailAlt =
  "A gearbox with Manual, Cruise and Conditional slots steers an agent loop. The loop holds the instruction in progress and cycles between inference and tool calls.";
const classDiagramUrl = "/design-patterns/gearbox/class-diagram.png";
const classDiagramAlt =
  "Class diagram of the Gearbox pattern. Gearbox reads Loop and holds an active GearboxMode. CruiseControlMode, ManualMode and ConditionalMode implement the GearboxMode interface.";
const sequenceDiagramUrl = "/design-patterns/gearbox/sequence-diagram.png";
const sequenceDiagramAlt =
  "Sequence diagram of one steering decision. The harness starts working on the next instruction and asks the Gearbox to steer. The Gearbox reads the instruction in progress, asks the active mode to decide, and returns a loop directive. The harness either runs the instruction and finishes it, or holds it in progress.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "gearbox pattern",
    "agent loop",
    "pause agent loop",
    "autonomous agent loop",
    "human in the loop",
    "AI agents",
    "Mozaik Agent",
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

export default function GearboxPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: TITLE,
          description: DESCRIPTION,
          url: `${site.url}${canonical}`,
          author: {
            "@type": "Person",
            name: site.author.name,
            url: site.author.url,
          },
          image: `${site.url}${ogImageUrl}`,
          isPartOf: `${site.url}/design-patterns`,
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            { label: "Design Patterns", href: "/design-patterns" },
            { label: TITLE, href: canonical },
          ]}
        />
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <AuthorTag className="mt-4" />
        <p className="mt-6 text-[13px] text-muted italic">
          A behavioral design pattern for changing how an agent loop advances
          while it is running.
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
            Encapsulate the rules for advancing a loop in interchangeable
            modes. Switch modes at runtime while preserving the loop&apos;s
            state and pending instruction.
          </p>

          <SectionHeading id="problem">Problem</SectionHeading>
          <p className="mt-4">
            Two agents work on the same project at the same time. One builds an
            API endpoint. The other builds the screen that uses it.
          </p>
          <p className="mt-4">
            At some point the frontend agent needs the endpoint, but it
            isn&apos;t ready yet. The agent has to wait for the backend agent
            and then continue where it left off. After that, both agents keep
            working at the same time.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              How can an agent pause its loop and continue later without losing
              the step it was about to take?
            </span>
          </p>

          <SectionHeading id="solution">Solution</SectionHeading>
          <p className="mt-4">
            Keep the next instruction on the{" "}
            <span className="text-ink">Loop</span> and give a{" "}
            <span className="text-ink">Gearbox</span> control over when it
            runs. The Loop comes from the{" "}
            <Link href="/design-patterns/backlog" className={textLink}>
              Backlog
            </Link>{" "}
            pattern, which keeps the loop&apos;s instructions as data.
          </p>
          <p className="mt-4">
            The Gearbox has two operations. Use <InlineCode>shift()</InlineCode>{" "}
            to select a mode and <InlineCode>steer()</InlineCode> to decide how
            the loop responds to a command or event.
          </p>
          <p className="mt-4">
            A mode defines how the loop responds to a steering input. Consider
            three possible responses when an inference finishes and a tool call
            is pending.
          </p>
          <Table
            head={["Mode", "What happens to the pending tool call?"]}
            rows={[
              ["Manual", "Wait for an explicit advance command."],
              ["Cruise Control", "Execute the call immediately."],
              [
                "Conditional",
                "Check a condition before proceeding. For example, pause if the call would modify a configuration file.",
              ],
            ]}
          />
          <p className="mt-4">
            These modes illustrate the design. A harness can introduce other
            modes through the same interface. Shifting changes how the next
            input is interpreted. The pending instruction stays in place.
          </p>

          <SectionHeading id="structure">Structure</SectionHeading>
          <figure className="my-8">
            <Image
              src={classDiagramUrl}
              alt={classDiagramAlt}
              width={1680}
              height={980}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <SectionHeading id="participants">Participants</SectionHeading>
          <Table
            head={["Participant", "Responsibility"]}
            rows={[
              [
                "Loop",
                "Holds the instruction in progress, such as an inference request or a tool call, and the instructions that are done.",
              ],
              [
                "Gearbox",
                "Checks that an instruction is available and delegates the decision to its current mode.",
              ],
              [
                "GearboxMode",
                "Decides how to respond to an input and can inspect the pending instruction.",
              ],
              [
                "CruiseControlMode",
                "Continues automatically after each completed instruction.",
              ],
              [
                "ManualMode",
                "Requires an explicit advance for each instruction.",
              ],
              [
                "ConditionalMode",
                "Tests the pending instruction against a condition. A Specification can express that condition independently of the mode.",
              ],
            ]}
          />

          <SectionHeading id="collaborations">Collaborations</SectionHeading>
          <p className="mt-4">
            After recording a result, the harness places the next instruction
            on the Loop. The Gearbox consults whichever mode is active when the
            completion event arrives.
          </p>
          <figure className="my-8">
            <Image
              src={sequenceDiagramUrl}
              alt={sequenceDiagramAlt}
              width={1680}
              height={1152}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            If the loop waits, a controller can select another mode before
            issuing the next command. The harness can then reconsider the same
            instruction under the new rules.
          </p>

          <SectionHeading id="implementation">Implementation</SectionHeading>
          <p className="mt-4">
            The code below comes from a{" "}
            <a
              href="https://github.com/Mijura/gearbox-pattern"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              runnable example
            </a>{" "}
            in TypeScript. The Loop is a{" "}
            <Link href="/design-patterns/backlog" className={textLink}>
              Backlog
            </Link>
            : it holds the instruction in progress and the ones that are done.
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

class Inference extends Instruction<InferenceParams, InferenceResult> { /* calls the model */ }
class ToolCall extends Instruction<ToolCallParams, ToolCallResult> { /* calls a tool */ }

class Loop {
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
          <p className="mt-4">
            Each mode answers one question: run the pending instruction now, or
            wait?
          </p>
          <CodeBlock>
            {`type SteeringInput = "advance" | "instruction_completed"
type LoopDirective = "execute" | "wait"
type GearboxMode = (input: SteeringInput, next: Instruction) => LoopDirective

// Always run the next instruction
const CruiseControlMode: GearboxMode = () => "execute"

// Run only when someone says advance
const ManualMode: GearboxMode = input =>
  input === "advance" ? "execute" : "wait"

const editsAFile = (instruction: Instruction) =>
  instruction instanceof ToolCall && instruction.parameters.name === "edit_file"

// Run automatically, but stop before a tool call that edits a file
const ConditionalMode: GearboxMode = (input, next) =>
  input === "advance" || !editsAFile(next) ? "execute" : "wait"`}
          </CodeBlock>
          <p className="mt-4">
            The Gearbox holds the current mode. <InlineCode>shift()</InlineCode>{" "}
            swaps it and <InlineCode>steer()</InlineCode> asks it.
          </p>
          <CodeBlock>
            {`class Gearbox {
  readonly mode: GearboxMode

  constructor(mode: GearboxMode) {
    this.mode = mode
  }

  shift(mode: GearboxMode) {
    return new Gearbox(mode)
  }

  steer(loop: Loop, input: SteeringInput): LoopDirective {
    const next = loop.inProgress
    return next ? this.mode(input, next) : "wait"
  }
}`}
          </CodeBlock>

          <SectionHeading id="example">Example</SectionHeading>
          <p className="mt-4">
            The agent starts in Cruise Control and runs at its own tempo.
          </p>
          <CodeBlock>
            {`let gearbox = new Gearbox(CruiseControlMode)

gearbox.steer(loop, "advance") // "execute"

// ▶ inference  "The test fails. Let me read it."
// ▶ tool_call  read_file(test/orders.test.ts)
// ▶ inference  "The timeout in config.json is too short."`}
          </CodeBlock>
          <p className="mt-4">
            Shift to Manual. The step in progress finishes, and the agent waits
            with the next instruction in progress.
          </p>
          <CodeBlock>
            {`gearbox = gearbox.shift(ManualMode)

loop.startWorking(editConfig)
gearbox.steer(loop, "instruction_completed") // "wait"

// ⏸ waiting  tool_call  edit_file(config.json)`}
          </CodeBlock>
          <p className="mt-4">Each advance runs exactly one instruction.</p>
          <CodeBlock>
            {`gearbox.steer(loop, "advance") // "execute"

// ▶ tool_call  edit_file(config.json)
// ⏸ waiting  inference  "Let me run the tests again."`}
          </CodeBlock>
          <p className="mt-4">
            Shift back to Cruise Control and advance once. The agent runs the
            instruction it was holding, then everything after it.
          </p>
          <CodeBlock>
            {`gearbox = gearbox.shift(CruiseControlMode)
gearbox.steer(loop, "advance") // "execute"

// ▶ inference  "Let me run the tests again."
// ▶ tool_call  run_tests(npm test)
// ▶ inference  "Tests pass. Done."`}
          </CodeBlock>

          <SectionHeading id="consequences">Consequences</SectionHeading>
          <p className="mt-4">
            The same loop can move from autonomous execution to single stepping
            without replaying the inference that produced the pending tool
            call. New modes can reuse the same executor.
          </p>
          <p className="mt-4">
            The harness must now preserve the active mode, pause state and any
            breakpoint acknowledgment across recovery. If a harness always runs
            continuously and has no steering requirements, a simple execution
            loop may be sufficient.
          </p>

          <SectionHeading id="applicability">Applicability</SectionHeading>
          <p className="mt-4">
            Use Gearbox when the same loop needs different rules for
            advancement over the course of a task. The rules might depend on a
            controller&apos;s commands, the kind of work pending or the current
            phase of the task.
          </p>
          <p className="mt-4">
            A useful test is to hold the pending instruction fixed and ask
            whether changing the mode should change what happens next. If the
            answer is yes, Gearbox gives those rules a place to live. A loop
            that always advances the same way gains little from it.
          </p>

          <SectionHeading id="related-patterns">Related patterns</SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">
                <Link href="/design-patterns/backlog" className={textLink}>
                  Backlog
                </Link>
                .
              </span>{" "}
              Keeps the loop&apos;s instructions as data: the one in progress
              and the ones that are done. Backlog gives the next instruction a
              place to wait, and Gearbox decides when it runs.
            </li>
            <li>
              <span className="text-ink">Strategy.</span> Provides a way to
              implement interchangeable modes. Each mode encapsulates a
              different rule for advancement, and the Gearbox delegates to the
              selected strategy.
            </li>
            <li>
              <span className="text-ink">Human-in-the-Loop (HITL).</span> Lets
              a person review or revise a pending instruction before advancing.
            </li>
            <li>
              <span className="text-ink">Loop Handoff.</span> Transfers control
              of a loop to another participant, who can keep or change its mode.
            </li>
            <li>
              <span className="text-ink">Automatic Gearbox.</span> Exposes
              steering through a tool or MCP server so the running system can
              select its own mode.
            </li>
          </ul>

          <SectionHeading id="conclusion">Conclusion</SectionHeading>
          <p className="mt-4">
            An agent loop doesn&apos;t need one fixed way of moving forward.
            Sometimes it should run on its own. Sometimes it should wait for
            another agent or a person. Sometimes it should go one step at a
            time.
          </p>
          <p className="mt-4">
            The Gearbox lets you switch between these while the agent is
            running. The step the agent was about to take stays where it is, so
            when the agent is allowed to continue, it picks up from that step
            instead of starting again. That is what lets two agents work at the
            same time, wait for each other when they have to, and then carry
            on.
          </p>

          <SectionHeading id="sources">References</SectionHeading>
          <p className="mt-4">
            <a
              href="https://github.com/jigjoy-ai/mozaik-agent"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Mozaik Agent
            </a>{" "}
            and{" "}
            <a
              href="https://github.com/jigjoy-ai/mozaik-network"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Mozaik Network
            </a>{" "}
            inspired this pattern. Mozaik Network connects agents so they can
            work concurrently, and Gearbox came from letting one agent wait for
            another without losing its place. The snippets illustrate the
            design independently of the framework API.
          </p>
          <p className="mt-4">
            Implementation:{" "}
            <a
              href="https://github.com/jigjoy-ai/mozaik-agent"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Mozaik Agent
            </a>{" "}
            implements Gearbox together with{" "}
            <Link href="/design-patterns/backlog" className={textLink}>
              Backlog
            </Link>
            . The two go hand in hand: Backlog holds the next instruction, and
            Gearbox decides when the loop moves on to it.
          </p>
        </div>

        <p className="mt-16">
          <Link href="/design-patterns" className={`text-[15px] ${textLink}`}>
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
