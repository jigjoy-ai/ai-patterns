import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { CodeBlock } from "@/components/code-block";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { PatternLabels } from "@/components/pattern-labels";
import { RelatedLinks } from "@/components/related-links";
import { SiteFooter } from "@/components/site-footer";
import { patterns } from "@/data/patterns";
import { site } from "@/lib/site";
import { FavoriteQuote } from "@/components/favorite-quote";

const entry = patterns.find((item) => item.slug === "process")!;
const TITLE = entry.name;
const DESCRIPTION = entry.summary;
const canonical = entry.href;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";
const thumbnailUrl = "/design-patterns/process/thumbnail.png";
const ogImageUrl = "/design-patterns/process/thumbnail-og.png";
const thumbnailAlt =
  "An inference, a tool call or a script goes into a process. The process shows its status, waiting time and running time, can be started, rejected or killed, and is executed by an environment.";
const statusImageUrl = "/design-patterns/process/status.png";
const statusImageAlt =
  "The statuses of a process. A waiting process is started and becomes running, or is rejected. A running process ends as done or failed, or is killed.";
const classDiagramUrl = "/design-patterns/process/class-diagram.png";
const classDiagramAlt =
  "Class diagram of the Process pattern. Process holds an Instruction, has a status, a waiting time and a running time, and has start(), reject(reason) and kill(). InferenceProcess, ToolCallProcess and ScriptProcess extend it. Process runs in an Environment, which has execute(instruction, signal) and is implemented by ModelProvider, LocalMachine and Sandbox.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "agent process pattern",
    "agent processor",
    "process execution",
    "tool call",
    "inference",
    "programmatic tool calling",
    "bridge pattern",
    "AI agents",
    "design patterns for AI agents",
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

export default function ProcessPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: TITLE,
          alternativeHeadline: "Agent Process",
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
        <PatternLabels pattern="process" />
        <p className="mt-6 text-[13px] text-muted italic">
          Also known as Agent Process. {DESCRIPTION}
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
          <SectionHeading id="intent" className="mt-0">Intent</SectionHeading>
          <p className="mt-4">
            Wrap every instruction the agent wants to run in a process. The process controls the work, and an environment does it. Both can change without the other.
          </p>

          <SectionHeading id="problem">Problem</SectionHeading>
          <p className="mt-4">
            An agent runs different kinds of work. It calls a model, it calls tools, and with <Link href="/agent-glossary/programmatic-tool-calling" className={textLink}>Programmatic Tool Calling</Link> it runs whole scripts. Each kind usually has its own code, and that code differs again for every provider.
          </p>
          <p className="mt-4">
            So simple questions are hard to answer. What is the agent doing right now? Can I stop it? Where did the ten minutes go? Each kind of work needs its own answer.
          </p>
          <p className="mt-4">
            <span className="text-ink">How can we see, stop and measure everything an agent runs in the same way?</span>
          </p>

          <SectionHeading id="solution">Solution</SectionHeading>
          <p className="mt-4">
            Separate the work from the control over it:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li><span className="text-ink">Instruction</span> is what to do. It only holds data: an input and, later, an output.</li>
            <li><span className="text-ink">Process</span> is the life of one instruction. It knows the status and the times, and it can be started, rejected or killed.</li>
            <li><span className="text-ink">Environment</span> does the work. It gets the instruction and executes it.</li>
          </ul>
          <p className="mt-4">
            The status is the same for every kind of work, so everyone looking at the agent sees the same thing:
          </p>
          <figure className="my-8">
            <Image
              src={statusImageUrl}
              alt={statusImageAlt}
              width={1680}
              height={420}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            A process exists before it runs. That is why it can be <span className="text-ink">rejected</span>: a person or a rule says no, and nothing happens. Once it is running, it can be <span className="text-ink">killed</span> instead.
          </p>
          <p className="mt-4">
            Every environment is called in the same way, but it doesn&apos;t have to be the same place. Inference can run at a model provider, a tool call on your machine and a script in a sandbox.
          </p>

          <SectionHeading id="structure">Structure</SectionHeading>
          <figure className="my-8">
            <Image
              src={classDiagramUrl}
              alt={classDiagramAlt}
              width={1680}
              height={1016}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            This is the idea of the <a href="https://en.wikipedia.org/wiki/Bridge_pattern" target="_blank" rel="noopener noreferrer" className={textLink}>Bridge</a> pattern. Process is one side, Environment is the other, and each can grow on its own.
          </p>

          <SectionHeading id="participants">Participants</SectionHeading>
          <Table
            head={["Participant", "Responsibility"]}
            rows={[
              ["Instruction", "Holds the input and, once it has run, the output. It has no behavior."],
              ["Process", "Keeps the status and the times. Has start(), reject() and kill()."],
              ["InferenceProcess, ToolCallProcess, ScriptProcess", "Add what only one kind of work has, such as the model, the tool, or the tool calls made by a script."],
              ["Environment", "The interface for executing an instruction."],
              ["ModelProvider, LocalMachine, Sandbox", "Examples of environments. Each executes the instruction in its own way."],
            ]}
          />

          <SectionHeading id="collaborations">Collaborations</SectionHeading>
          <p className="mt-4">
            The harness creates a process for each instruction. While it waits, a person, a rule or another agent can reject it. When it starts, the process gives the instruction to its environment and records how it ended.
          </p>

          <SectionHeading id="implementation">Implementation</SectionHeading>
          <p className="mt-4">
            The instruction is plain data, and the environment has one method. The signal tells the environment to stop.
          </p>
          <CodeBlock>
            {`type Instruction<Input = unknown, Output = unknown> = {
  readonly input: Input
  output?: Output
}

interface Environment {
  execute(instruction: Instruction, signal: AbortSignal): Promise<unknown>
}`}
          </CodeBlock>
          <p className="mt-4">
            The process holds the instruction and controls its life.
          </p>
          <CodeBlock>
            {`type Status = "waiting" | "running" | "done" | "failed" | "rejected" | "killed"

abstract class Process<I extends Instruction = Instruction> {
  abstract readonly type: string
  readonly id = crypto.randomUUID()
  readonly createdAt = Date.now()
  readonly instruction: I
  status: Status = "waiting"
  startedAt?: number
  endedAt?: number

  private environment: Environment
  private controller = new AbortController()

  constructor(instruction: I, environment: Environment) {
    this.instruction = instruction
    this.environment = environment
  }

  async start() {
    if (this.status !== "waiting") throw new Error(\`Process is \${this.status}\`)
    this.status = "running"
    this.startedAt = Date.now()
    try {
      const output = await this.environment.execute(this.instruction, this.controller.signal)
      this.end("done", output)
    } catch (error) {
      this.end("failed", error)
    }
  }

  reject(reason: string) {
    if (this.status !== "waiting") throw new Error(\`Process is \${this.status}\`)
    this.end("rejected", reason)
  }

  kill() {
    if (this.status !== "running") return
    this.controller.abort()
    this.end("killed")
  }

  get waitingTime() {
    return (this.startedAt ?? this.endedAt ?? Date.now()) - this.createdAt
  }

  get runningTime() {
    return this.startedAt ? (this.endedAt ?? Date.now()) - this.startedAt : 0
  }

  private end(status: Status, output?: unknown) {
    if (this.endedAt) return // already killed, so a late result is ignored
    this.status = status
    this.instruction.output = output
    this.endedAt = Date.now()
  }
}`}
          </CodeBlock>
          <p className="mt-4">
            Each kind of work adds only what is special about it.
          </p>
          <CodeBlock>
            {`class InferenceProcess extends Process<Instruction<InferenceInput>> {
  readonly type = "inference"
  get model() { return this.instruction.input.model }
}

class ToolCallProcess extends Process<Instruction<ToolCallInput>> {
  readonly type = "tool_call"
  get tool() { return this.instruction.input.name }
}

class ScriptProcess extends Process<Instruction<ScriptInput>> {
  readonly type = "script"
  readonly children: Process[] = [] // the tool calls the script makes
}`}
          </CodeBlock>

          <SectionHeading id="example">Example</SectionHeading>
          <p className="mt-4">
            The agent runs the tests in the background and wants to edit a file. Both are processes, so both have a status.
          </p>
          <CodeBlock>
            {`const tests = new ToolCallProcess({ input: { name: "run_tests", args: {} } }, machine)
const edit = new ToolCallProcess(
  { input: { name: "edit_file", args: { path: "config.json" } } },
  machine,
)

tests.start() // not awaited, so it runs in the background

tests.status // "running"
edit.status // "waiting"`}
          </CodeBlock>
          <p className="mt-4">
            Reject the edit before it runs, and kill the tests while they are running.
          </p>
          <CodeBlock>
            {`edit.reject("Don't change the config")
tests.kill()

edit.status // "rejected"
tests.status // "killed"`}
          </CodeBlock>
          <p className="mt-4">
            Measuring works for every kind of work too. This shows where the time goes:
          </p>
          <CodeBlock>
            {`const timeByType: Record<string, number> = {}

for (const process of processes) {
  timeByType[process.type] = (timeByType[process.type] ?? 0) + process.runningTime
}`}
          </CodeBlock>

          <SectionHeading id="consequences">Consequences</SectionHeading>
          <p className="mt-4">
            Benefits:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li><span className="text-ink">You can see it.</span> One list shows everything the agent is running, waiting to run, or has finished.</li>
            <li><span className="text-ink">You can stop it.</span> Rejecting and killing work the same way for a model, a tool and a script.</li>
            <li><span className="text-ink">You can measure it.</span> Time is counted by type, and waiting is separate from running. An agent that waited seven minutes for an approval is not a slow agent.</li>
            <li><span className="text-ink">You can extend it.</span> A new provider is a new environment, and a new kind of work is a new process. The code that controls them stays the same.</li>
            <li>
              <span className="text-ink">
                You can choose how to handle it.
              </span>{" "}
              Each kind of process can get its own strategy: retry a failed
              inference, ask a person before a tool call, or kill a script that
              runs too long.
            </li>
          </ul>
          <p className="mt-4">
            Limitations:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li><span className="text-ink">It takes extra work.</span> You build and maintain the abstraction before you get anything back.</li>
            <li><span className="text-ink">Killed does not mean undone.</span> If the email was sent, it stays sent. The environment must also listen to the signal, or the work goes on in the background.</li>
            <li><span className="text-ink">There is no pause.</span> A model usually can&apos;t stop halfway through an answer and continue later. You can only hold a process before it starts.</li>
            <li><span className="text-ink">A script needs more care.</span> Killing it should also stop the tool calls it has started.</li>
          </ul>

          <SectionHeading id="applicability">Applicability</SectionHeading>
          <p className="mt-4">
            Use Process when an agent runs more than one kind of work and someone needs to see it, approve it, stop it or measure it. It helps most when work runs in the background or several things run at once. A short agent with a few quick tools doesn&apos;t need it.
          </p>

          <SectionHeading id="related-patterns">Related patterns</SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li><span className="text-ink"><Link href="/design-patterns/backlog" className={textLink}>Backlog</Link>.</span>{" "}Keeps the processes of a loop: the ones in progress and the ones that are done.</li>
            <li><span className="text-ink"><Link href="/design-patterns/gearbox" className={textLink}>Gearbox</Link>.</span>{" "}Decides when the next step runs. A waiting process gives it something to hold.</li>
            <li><span className="text-ink"><Link href="/design-patterns/llm-gateway" className={textLink}>LLM Gateway</Link>.</span>{" "}Gives one interface to many model providers, so it can be the environment for inference.</li>
            <li><span className="text-ink">Bridge.</span> Separates what controls the work from what does it.</li>
            <li>
              <span className="text-ink">Strategy.</span> Puts each way of
              handling a process, such as a retry or a time limit, in its own
              object, so it can be swapped.
            </li>
            <li><span className="text-ink">Command.</span> Turns a request into an object. An instruction does the same, but leaves the running to the environment.</li>
          </ul>

          <SectionHeading id="conclusion">Conclusion</SectionHeading>
          <p className="mt-4">
            An operating system doesn&apos;t care what a program does. It can list it, stop it and measure it, because every running program is a process.
          </p>
          <p className="mt-4">
            An agent processor can do the same for agents. Inference, tool calls and scripts are different work, but each one is a process.
          </p>

          <SectionHeading id="sources">References</SectionHeading>
          <p className="mt-4">
            The structure follows <a href="https://en.wikipedia.org/wiki/Bridge_pattern" target="_blank" rel="noopener noreferrer" className={textLink}>Bridge</a> from the book Design Patterns. The name comes from the{" "}<a href="https://en.wikipedia.org/wiki/Process_(computing)" target="_blank" rel="noopener noreferrer" className={textLink}>process</a> in operating systems.
          </p>
        </div>

        <RelatedLinks pattern="process" />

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
