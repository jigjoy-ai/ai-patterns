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

const entry = patterns.find((item) => item.slug === "loop-checkpoint")!;
const TITLE = entry.name;
const DESCRIPTION = entry.summary;
const canonical = entry.href;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";
const thumbnailUrl = "/design-patterns/loop-checkpoint/thumbnail.png";
const thumbnailAlt =
  "A checkpoint history for a coding agent. It read an issue, planned a fix, a failed edit of login.ts is dimmed, then a second attempt edited session.ts, tests passed, and a pull request was opened.";
const classDiagramUrl = "/design-patterns/loop-checkpoint/class-diagram.png";
const classDiagramAlt =
  "Class diagram of the Checkpoint pattern. The agent creates a checkpoint and can restore one. CheckpointHistory contains checkpoints and a cursor, and can append, undo, redo, and read the current checkpoint. A checkpoint has an id, a type, and parameters or a result.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "loop checkpoints",
    "version control for AI agents",
    "AI agents",
    "Hronika",
    "checkpoint",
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
        url: thumbnailUrl,
        width: 1680,
        height: 778,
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

export default function LoopCheckpointsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: TITLE,
          alternativeHeadline: "Loop Checkpoint",
          description: DESCRIPTION,
          url: `${site.url}${canonical}`,
          author: {
            "@type": "Person",
            name: site.author.name,
            url: site.author.url,
          },
          image: `${site.url}${thumbnailUrl}`,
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
        <PatternLabels pattern="loop-checkpoint" />
        <p className="mt-6 text-[13px] text-muted italic">
          Also known as Loop Checkpoint. {DESCRIPTION}
        </p>

        <figure className="mt-10 overflow-x-auto">
          <Image
            src={thumbnailUrl}
            alt={thumbnailAlt}
            width={1680}
            height={778}
            priority
            className="h-auto w-full min-w-[36rem] rounded-lg"
          />
        </figure>

        <div className="mt-10 text-[15px] leading-relaxed text-ink/80">
          <SectionHeading id="intent" className="mt-0">
            Intent
          </SectionHeading>
          <p className="mt-4">
            Record each inference and each tool call as a checkpoint on an
            agent, and keep a cursor so execution can return to an earlier
            checkpoint without the agent interpreting the payload of that
            step.
          </p>

          <SectionHeading id="problem">Problem</SectionHeading>
          <p className="mt-4">
            An agent loop accumulates context. Each inference adds the
            model&apos;s response. Each tool call adds its parameters and its
            result. The next inference reads what the earlier steps left
            behind.
          </p>
          <p className="mt-4">
            While the work is going well, that record is the agent&apos;s
            memory. When a step is wrong, the same record becomes a burden. A
            failed edit, a rejected plan, or a tool result that does not belong
            to the task stays in the transcript. Later inferences reason over
            it, and the context grows longer than the task requires.
          </p>
          <p className="mt-4">
            <span className="text-ink">Starting again drops sound work.</span>{" "}
            The steps that were right leave with the step that was wrong.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              Cutting or summarizing the transcript replaces a precise state.
            </span>{" "}
            The front of the transcript may hold the goal. A summary is an
            approximation of the context the agent would need in order to
            continue.
          </p>
          <p className="mt-4">
            <span className="text-ink">Replaying the loop repeats effects.</span>{" "}
            The same files are written again, the same messages are sent, and
            the same paid calls are made.
          </p>
          <p className="mt-4">
            This is version control for AI agents. Every inference and every
            tool call can be saved, and an earlier save can become the current
            context.
          </p>
          <p className="mt-4">
            Hronika saves every inference and tool call as a checkpoint. If
            your agent&apos;s context gets messy or too long, you can step back
            to an earlier checkpoint.
          </p>
          <p className="mt-4">
            The design question is how to keep those revisions without making
            the history responsible for the shape of the context.
          </p>

          <SectionHeading id="motivation">Motivation</SectionHeading>
          <p className="mt-4">
            Consider a coding agent asked to fix a bug. It reads the issue,
            plans a change, edits a file, and runs the tests. The tests fail.
            The context now contains the failed edit and the failure. The
            following inference is drawn toward repairing that attempt, even
            when the better course is to return to the plan and change a
            different file.
          </p>
          <p className="mt-4">
            The figure at the top is that record. Each row is a checkpoint.
            The marked row is the cursor, the step the agent is on. The failed
            edit is still in the list, and it is no longer the current step.
          </p>
          <p className="mt-4">
            Stepping back has to move that cursor. It does not have to know
            whether a checkpoint holds a list of messages, a tool&apos;s
            arguments, or a model&apos;s reply. Those payloads differ. The
            operation that moves the cursor is the same for all of them.
          </p>
          <p className="mt-4">
            The agent already owns the list and the cursor. It is the object
            that can record a step and the object that can make an earlier
            step current.
          </p>

          <SectionHeading id="solution">Solution</SectionHeading>
          <p className="mt-4">
            The Checkpoint pattern records every inference and every tool
            call as a checkpoint on an agent, and keeps a cursor on the current
            one.
          </p>
          <p className="mt-4">
            A checkpoint is one step. A request carries its parameters. A
            result carries its result. The agent stores them in order. The
            cursor is the index of the step the agent is on.
          </p>
          <p className="mt-4">The pattern introduces three operations:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Append.</span> Record a checkpoint at
              the cursor and advance the cursor onto it.
            </li>
            <li>
              <span className="text-ink">Undo.</span> Move the cursor back one
              checkpoint.
            </li>
            <li>
              <span className="text-ink">Redo.</span> Move the cursor forward
              one checkpoint.
            </li>
          </ul>
          <p className="mt-4">
            Undo and redo leave the checkpoints in place and change only the
            cursor. Append after an undo replaces the checkpoints after the
            cursor. That tail is the redo path, and a new attempt takes its
            place.
          </p>
          <p className="mt-4">
            The central principle is:{" "}
            <span className="text-ink">
              every inference and every tool call is a checkpoint, and the
              cursor is the checkpoint the agent continues from.
            </span>
          </p>
          <p className="mt-4">
            This is the Memento pattern. The agent externalizes one step as a
            checkpoint and can restore that step later. The checkpoint is the
            memento. The checkpoint history is the caretaker: it keeps the
            checkpoints and the cursor, and it does not interpret{" "}
            <InlineCode>parameters</InlineCode> or{" "}
            <InlineCode>result</InlineCode>.
          </p>

          <SectionHeading id="structure">Structure</SectionHeading>
          <p className="mt-4">
            The pattern has three participants: an agent, a checkpoint, and a
            checkpoint history.
          </p>
          <figure className="my-8">
            <Image
              src={classDiagramUrl}
              alt={classDiagramAlt}
              width={1680}
              height={952}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <SectionHeading id="participants">Participants</SectionHeading>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-line font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  <th scope="col" className="py-3 pr-4 font-normal">
                    Participant
                  </th>
                  <th scope="col" className="py-3 font-normal">
                    Responsibility
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Agent
                    <span className="mt-1 block font-mono text-[12px] font-normal text-muted">
                      Agent · originator
                    </span>
                  </th>
                  <td className="py-3">
                    Creates a checkpoint for a step through{" "}
                    <InlineCode>createCheckpoint()</InlineCode>, and reads a
                    checkpoint again through{" "}
                    <InlineCode>restore(checkpoint)</InlineCode> when that step
                    becomes current. It understands the payload.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Checkpoint
                    <span className="mt-1 block font-mono text-[12px] font-normal text-muted">
                      Checkpoint · memento
                    </span>
                  </th>
                  <td className="py-3">
                    One recorded step. <InlineCode>inference_request</InlineCode>{" "}
                    and <InlineCode>tool_call_request</InlineCode> carry{" "}
                    <InlineCode>parameters</InlineCode>.{" "}
                    <InlineCode>inference_result</InlineCode> and{" "}
                    <InlineCode>tool_call_result</InlineCode> carry{" "}
                    <InlineCode>result</InlineCode>.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Checkpoint history
                    <span className="mt-1 block font-mono text-[12px] font-normal text-muted">
                      CheckpointHistory · caretaker
                    </span>
                  </th>
                  <td className="py-3">
                    Keeps <InlineCode>checkpoints</InlineCode> and the{" "}
                    <InlineCode>cursor</InlineCode>. Records a step through{" "}
                    <InlineCode>append(checkpoint)</InlineCode>, moves the
                    cursor through <InlineCode>undo()</InlineCode> and{" "}
                    <InlineCode>redo()</InlineCode>, and returns the current
                    step through <InlineCode>getCheckpoint()</InlineCode>. It
                    does not interpret the payload. In the service this
                    participant is the <InlineCode>Agent</InlineCode> class.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <SectionHeading id="collaborations">Collaborations</SectionHeading>
          <p className="mt-4">
            When an inference or a tool call is about to run, or when it has
            returned, that step is appended. The cursor advances onto the new
            checkpoint. <InlineCode>getCheckpoint</InlineCode> is then that
            step.
          </p>
          <p className="mt-4">
            Undo moves the cursor back one checkpoint. Redo moves it forward,
            as long as the checkpoints after the cursor are still there. The
            payloads are not rewritten. The current step changes because the
            index changes.
          </p>
          <p className="mt-4">
            If a new checkpoint is appended after an undo, the checkpoints
            after the cursor are replaced. The abandoned tail was the redo
            path. The new attempt continues from the cursor.
          </p>
          <p className="mt-4">
            Moving the cursor changes which step is current. A file the agent
            already wrote stays written, and a message it already sent stays
            sent. Returning the workspace itself to an earlier point is a
            separate operation. The pattern versions the steps the agent took.
          </p>

          <SectionHeading id="implementation">Implementation</SectionHeading>
          <p className="mt-4">
            The following implementation is the domain model in Hronika&apos;s
            checkpoints service. An agent keeps its checkpoints and a cursor.
            A checkpoint is one request or one result. The service also keeps
            the agent&apos;s owner and project. Those fields are omitted here.
            They do not change how a checkpoint is recorded or how the cursor
            moves.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            1. Record one step as a checkpoint
          </h3>
          <p className="mt-4">
            A checkpoint is a request or a result. Requests carry parameters.
            Results carry a result. The agent treats both payloads as values
            it stores and returns.
          </p>
          <CodeBlock>
            {`export type Checkpoint =
  | {
      readonly id: string
      readonly type: "inference_request"
      readonly parameters: unknown
    }
  | {
      readonly id: string
      readonly type: "tool_call_request"
      readonly parameters: unknown
    }
  | {
      readonly id: string
      readonly type: "inference_result"
      readonly result: unknown
    }
  | {
      readonly id: string
      readonly type: "tool_call_result"
      readonly result: unknown
    }`}
          </CodeBlock>
          <p className="mt-4">
            These four types are the recorded steps.{" "}
            <InlineCode>parameters</InlineCode> and{" "}
            <InlineCode>result</InlineCode> are{" "}
            <InlineCode>unknown</InlineCode> because the checkpoint history
            does not depend on their shape. A change to a prompt, a tool
            argument, or a model reply stays inside the checkpoint.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            2. Keep the checkpoints and the cursor on the history
          </h3>
          <p className="mt-4">
            The caretaker is the checkpoint history. The cursor is the index
            of the current checkpoint. A new history starts with an empty list
            and a cursor of <InlineCode>-1</InlineCode>, before any step. In
            the service this history is kept by <InlineCode>Agent</InlineCode>.
          </p>
          <CodeBlock>
            {`export class Agent {
  private checkpoints: Checkpoint[]
  private cursor: number

  getCheckpoint(): Checkpoint | undefined {
    return this.checkpoints[this.cursor]
  }

  append(checkpoint: Checkpoint): void {
    // Starting new work after undo replaces the redo path.
    this.checkpoints.splice(this.cursor + 1, Infinity, checkpoint)
    this.cursor++
  }

  undo(): Checkpoint {
    if (this.cursor >= 0) this.cursor--
    return this.checkpoints[this.cursor]
  }

  redo(): Checkpoint {
    if (this.cursor + 1 < this.checkpoints.length) this.cursor++
    return this.checkpoints[this.cursor]
  }
}`}
          </CodeBlock>
          <p className="mt-4">
            <InlineCode>append</InlineCode> writes the new checkpoint at the
            position after the cursor and drops whatever followed. The cursor
            then advances onto the checkpoint just written.
          </p>
          <p className="mt-4">
            <InlineCode>undo</InlineCode> and <InlineCode>redo</InlineCode>{" "}
            move the cursor and return the checkpoint it lands on. They do not
            change a checkpoint. Undo from the first checkpoint moves the
            cursor to before any step, and there is then no current checkpoint.
            Redo on the last checkpoint leaves the cursor where it is. The
            application that persists the agent refuses a move that does not
            land on a checkpoint.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            3. Append a checkpoint after the step
          </h3>
          <p className="mt-4">
            A request is recorded before it runs. Its result is recorded when
            it returns. Both are appends.
          </p>
          <CodeBlock>
            {`agent.append({
  id: requestId,
  type: "tool_call_request",
  parameters: {
    name: "edit_file",
    path: "src/login.ts",
  },
})

agent.append({
  id: resultId,
  type: "tool_call_result",
  result: {
    exitCode: 1,
  },
})`}
          </CodeBlock>
          <p className="mt-4">
            After the second append, <InlineCode>getCheckpoint</InlineCode>{" "}
            returns the tool-call result. The request is the checkpoint before
            it. An inference is recorded the same way, as{" "}
            <InlineCode>inference_request</InlineCode> and then{" "}
            <InlineCode>inference_result</InlineCode>.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            4. Step back, and step forward again
          </h3>
          <p className="mt-4">
            Stepping back is moving the cursor. The checkpoints stay where
            they are, which is what makes redo possible.
          </p>
          <CodeBlock>
            {`const previous = agent.undo()

const again = agent.redo()`}
          </CodeBlock>
          <p className="mt-4">
            <InlineCode>previous</InlineCode> is the checkpoint the cursor
            moved onto. <InlineCode>again</InlineCode> is the one it left, if
            no new checkpoint was appended in between. The application that
            asks for undo or redo persists the agent afterward. It chooses a
            direction. It does not read <InlineCode>parameters</InlineCode> or{" "}
            <InlineCode>result</InlineCode> in order to move the cursor.
          </p>

          <SectionHeading id="example">Example</SectionHeading>
          <p className="mt-4">
            Return to the coding agent in the figure.
          </p>
          <p className="mt-4">
            The agent appends a checkpoint for reading the issue, then one for
            the plan, then a tool-call request that edits{" "}
            <InlineCode>login.ts</InlineCode>, then the result of the tests.
            The tests fail. The cursor is on that result, so the next inference
            would continue from the failure.
          </p>
          <p className="mt-4">
            Undo moves the cursor back one checkpoint at a time. After the
            failed result and the edit have been stepped back over, the cursor
            is on the plan. Those later checkpoints are still in the list,
            after the cursor. Redo can return to them. They are not the
            current step.
          </p>
          <p className="mt-4">
            The second attempt appends a tool call that edits{" "}
            <InlineCode>session.ts</InlineCode>. Append replaces the
            checkpoints after the cursor, so the failed edit and the failed
            tests leave the list. The cursor advances onto the new attempt.
            The tests pass, and the agent appends the pull request. The cursor
            is on that checkpoint.
          </p>
          <p className="mt-4">
            The workspace may still contain the edit to{" "}
            <InlineCode>login.ts</InlineCode>. Moving the cursor changed which
            step is current. Changing the files back is a further tool call,
            recorded as its own checkpoint, once the agent is continuing from
            the plan.
          </p>

          <SectionHeading id="consequences">Consequences</SectionHeading>
          <h3 className="mt-6 text-[15px] text-ink">Benefits</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">
                Version control for the agent&apos;s execution.
              </span>{" "}
              Every inference and every tool call is a checkpoint. The cursor
              is the revision the agent is on, and undo and redo move it.
            </li>
            <li>
              <span className="text-ink">An opaque step.</span> The agent stores
              parameters and results without depending on their shape. A prompt,
              a tool argument, and a model reply can change without a change to
              append, undo, or redo.
            </li>
            <li>
              <span className="text-ink">Redo survives an undo.</span> Undo
              moves the cursor and leaves the later checkpoints in place. The
              abandoned attempt can be returned to, until a new checkpoint is
              appended.
            </li>
            <li>
              <span className="text-ink">One operation for every step.</span>{" "}
              Inference requests, tool-call requests, and both kinds of result
              are appended and stepped through in the same way.
            </li>
          </ul>
          <h3 className="mt-6 text-[15px] text-ink">Liabilities</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">A step can be large.</span> Parameters
              and results are stored as they were recorded. A long prompt or a
              large tool result is the size of that checkpoint. The cursor move
              itself does not copy them.
            </li>
            <li>
              <span className="text-ink">External effects remain.</span> The
              cursor can leave a tool-call result behind. The world may already
              contain the writes, messages, and charges of that call.
            </li>
            <li>
              <span className="text-ink">The world may have moved.</span> A
              file, an issue, or a collaborator may have changed since the
              checkpoint was taken. The step still holds the parameters or the
              result recorded then.
            </li>
            <li>
              <span className="text-ink">Undo moves one step.</span> Returning
              to the plan takes one undo for each checkpoint after it. A new
              append then replaces the redo path, so the abandoned tail is not
              kept beside the new attempt.
            </li>
            <li>
              <span className="text-ink">The cursor is the policy.</span> The
              pattern provides append, undo, and redo. How many steps to step
              back, and when a person must choose, are decisions the
              application still has to make.
            </li>
          </ul>

          <SectionHeading id="applicability">Applicability</SectionHeading>
          <p className="mt-4">
            Use Checkpoint when an agent&apos;s context is part of the
            work product, and execution must be able to return to a precise
            earlier state.
          </p>
          <p className="mt-4">Typical applications include:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Coding agents.</span> Leave a failed
              edit behind and continue from the plan.
            </li>
            <li>
              <span className="text-ink">Long-running tasks.</span> Step back
              before a context is compacted, and keep the state that was
              compacted from.
            </li>
            <li>
              <span className="text-ink">Debugging a run.</span> Inspect the
              context at a chosen inference or tool call.
            </li>
            <li>
              <span className="text-ink">Human choice.</span> Let a person
              select the revision the agent should continue from.
            </li>
          </ul>
          <p className="mt-4">
            The pattern earns less in a short loop whose context is discarded
            at the end of a single request, and in a setting that must not
            retain prior states.
          </p>

          <SectionHeading id="related-patterns">Related patterns</SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">
                <Link href="/design-patterns/backlog" className={textLink}>
                  Backlog
                </Link>.
              </span>{" "}
              Keeps the instruction in progress and the list of instructions
              that are done. Checkpoints let the agent move back and forth
              through that list.
            </li>
            <li>
              <span className="text-ink">
                <Link href="/design-patterns/gearbox" className={textLink}>
                  Gearbox
                </Link>.
              </span>{" "}
              Decides whether the pending instruction runs now or waits. A
              checkpoint records the request or the result. A loop can hold an
              instruction in a waiting gear and, once it is known or has
              finished, append a checkpoint.
            </li>
            <li>
              <span className="text-ink">Command.</span> Encapsulates an
              operation and can provide a way to undo that operation&apos;s
              effect. Moving the cursor returns the agent to an earlier step.
              Undoing a write, a message, or a charge is the command&apos;s
              concern. The two patterns meet when both the steps and the
              workspace should return to an earlier point.
            </li>
          </ul>

          <SectionHeading id="conclusion">Conclusion</SectionHeading>
          <p className="mt-4">
            An agent that can only move forward has a transcript. An agent
            that can return to a saved state has version control over its
            execution.
          </p>
          <p className="mt-4">
            The agent keeps each request and each result, and the cursor
            selects the current one. Undo and redo move the cursor. Append
            records the next step, and after an undo it replaces the redo
            path.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              Every inference and every tool call can be a checkpoint, and any
              earlier checkpoint can become the context the agent continues
              from.
            </span>
          </p>

          <SectionHeading id="hronika">Hronika</SectionHeading>
          <p className="mt-4">
            <a
              href="https://hronika.io"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Hronika
            </a>{" "}
            is an implementation of this pattern: version control for AI
            agents.
          </p>
          <p className="mt-4">
            Hronika saves every inference and tool call as a checkpoint. If
            your agent&apos;s context gets messy or too long, you can step back
            to an earlier checkpoint.
          </p>
          <p className="mt-4">
            Undo moves the cursor back one checkpoint and leaves the later
            checkpoints in place, so the attempt can be redone. Appending the
            next step replaces that redo path and continues from the cursor.
          </p>
          <p className="mt-4">
            A caller records a step, and undoes the last one, through the
            Hronika API. <InlineCode>save</InlineCode> appends the checkpoint.{" "}
            <InlineCode>undo</InlineCode> moves the cursor:
          </p>
          <CodeBlock>
            {`import { createHronika } from "hronika"

const hronika = createHronika()

await hronika.save({
  agentId: "coding-agent",
  type: "inference_request",
  parameters: { model, messages },
})

await hronika.undo("coding-agent")`}
          </CodeBlock>
          <p className="mt-4">
            The checkpoint in <InlineCode>save</InlineCode> is the same step
            the agent stores: a type, and parameters or a result.{" "}
            <InlineCode>undo</InlineCode> is the cursor moving back. The figure
            at the top of this page is that list, with the cursor on the
            current step.
          </p>
          <p className="mt-4">
            You can try it at{" "}
            <a
              href="https://hronika.io"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              hronika.io
            </a>.
          </p>
        </div>

        <RelatedLinks pattern="loop-checkpoint" />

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
