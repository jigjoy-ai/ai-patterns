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

const entry = patterns.find((item) => item.slug === "behavior-policy")!;
const TITLE = entry.name;
const DESCRIPTION = entry.summary;
const canonical = entry.href;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";
const thumbnailUrl = "/design-patterns/behavior-policy/thumbnail.png";
const thumbnailAlt =
  "An event and a policy of behaviors are evaluated into a command. Rules can be added to or removed from the policy.";
const classDiagramUrl = "/design-patterns/behavior-policy/class-diagram.png";
const classDiagramAlt =
  "Class diagram of the Behavior Policy pattern. An agent evaluates a policy with the current context. The policy contains behavior rules, and each rule refers to a condition, an input resolver, and a command.";
const sequenceDiagramUrl = "/design-patterns/behavior-policy/sequence-diagram.png";
const sequenceDiagramAlt =
  "Sequence diagram of an edit policy. The agent harness asks the rule engine to apply the policy. The engine tests conditions, resolves edit input, invokes a command, and returns a directive. When the file revision matches, the harness applies the edit. When the file has changed, the harness rereads it and applies the policy again.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "behavior policy",
    "rule engine",
    "agent behavior",
    "policy",
    "AI agents",
    "Mozaik Rule Engine",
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
        height: 462,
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

export default function BehaviorPolicyPage() {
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
          image: `${site.url}${thumbnailUrl}`,
          isPartOf: `${site.url}/design-patterns`,
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            {
              label: "Design Patterns",
              href: "/design-patterns",
            },
            { label: TITLE, href: canonical },
          ]}
        />
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <AuthorTag className="mt-4" />
        <p className="mt-6 text-[13px] text-muted italic">{DESCRIPTION}</p>

        <div className="mt-10 text-[15px] leading-relaxed text-ink/80">
          <SectionHeading id="intent" className="mt-0">
            Intent
          </SectionHeading>
          <p className="mt-4">
            Define an agent&apos;s behaviors as independent rules. Each rule
            describes a situation the agent can recognize and an action it can
            take. Evaluate the rules against the agent&apos;s current context so
            that the same agent can respond differently over the course of a
            task.
          </p>

          <SectionHeading id="problem">Problem</SectionHeading>
          <p className="mt-4">
            Consider two coding agents working on the same project. One reads a
            file and prepares an edit. While it is reasoning, the other agent
            changes the file. The first agent still has the same goal and the
            same pending tool call, but the edit was prepared against an earlier
            version. It now needs to read the file again and reconsider the
            change.
          </p>
          <p className="mt-4">
            It is straightforward to add a version check to the file tool. Then
            a reviewer asks to approve changes to a particular file. An agent
            working alone can usually proceed, an agent with a stale edit should
            reconsider, and an agent awaiting review should wait. Each behavior
            makes sense on its own. Embedding all three in the tool makes file
            editing responsible for decisions about reasoning and collaboration.
            Putting them all in the loop gives the loop the same burden.
          </p>
          <p className="mt-4">
            How can an agent acquire new ways of handling a situation while
            keeping the mechanics of running the agent stable?
          </p>

          <SectionHeading id="solution">Solution</SectionHeading>
          <p className="mt-4">
            Represent each behavior as a rule that pairs a condition with an
            action. Group the rules that an agent can use into a policy.
            Whenever the agent reaches a decision point, evaluate its policy
            against the facts available at that moment.
          </p>
          <p className="mt-4">Three operations give the pattern its shape.</p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Observe the situation.</span> Capture
              the facts that matter to this decision, such as the pending edit,
              the revision the agent read, and the current revision.
            </li>
            <li>
              <span className="text-ink">Evaluate the rules.</span> Test each
              relevant condition against those facts. The policy determines how
              to handle overlapping behaviors when they can occur together.
            </li>
            <li>
              <span className="text-ink">Apply the behavior.</span> Give the
              action the input it needs. When its result or an external event
              changes the situation, evaluate again at the next decision point.
            </li>
          </ol>
          <p className="mt-4">
            The rules themselves can stay the same throughout a run. An agent
            that could apply an edit a moment ago can now reconsider it because
            one fact changed. A developer can also give the agent another
            behavior by extending its policy.
          </p>

          <SectionHeading id="structure">Structure</SectionHeading>
          <figure className="my-8">
            <Image
              src={classDiagramUrl}
              alt={classDiagramAlt}
              width={1680}
              height={1271}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            The diagram shows the conceptual model. Mozaik represents a rule as
            a definition that refers to a condition, an input resolver, and a
            command by name.
          </p>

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
                  </th>
                  <td className="py-3">
                    Reaches a decision point and supplies the context needed to
                    decide how to act.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Agent context
                  </th>
                  <td className="py-3">
                    Describes the situation at that point. It can include facts
                    about the agent, its environment, and its peers.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Policy
                  </th>
                  <td className="py-3">
                    Groups the behaviors available to the agent and defines how
                    applicable rules take effect.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Behavior rule
                  </th>
                  <td className="py-3">
                    Associates a recognizable situation with an action.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Condition
                  </th>
                  <td className="py-3">
                    Determines whether the situation described by a rule holds.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Input resolver
                  </th>
                  <td className="py-3">
                    Maps the current agent context to the input expected by the
                    command.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Command
                  </th>
                  <td className="py-3">
                    Carries out the response or returns a directive for the
                    agent harness to carry out.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <SectionHeading id="collaborations">Collaborations</SectionHeading>
          <p className="mt-4">
            The agent reaches a pending file edit. Its harness supplies the
            policy with the revision the agent read and the revision now in the
            workspace. The condition examines those facts. When its rule
            applies, the input resolver extracts the file path from the context.
            The command receives that path and returns a directive telling the
            harness how to proceed.
          </p>
          <figure className="my-8">
            <Image
              src={sequenceDiagramUrl}
              alt={sequenceDiagramAlt}
              width={1680}
              height={1313}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            Reconsidering an edit creates a fresh decision point. The agent
            checks the revised edit too, since a peer may have changed the file
            again.
          </p>

          <SectionHeading id="implementation">Implementation</SectionHeading>
          <p className="mt-4">
            The following TypeScript example uses the rule definition,
            conditions, resolvers, commands, and policy evaluation API from{" "}
            <a
              href="https://github.com/jigjoy-ai/mozaik-rule-engine"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Mozaik Rule Engine
            </a>
            . The edit context and directives are specific to this example.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            1. Model the agent&apos;s situation
          </h3>
          <CodeBlock>
            {`type EditContext = {
    path: string
    readRevision: string
    currentRevision: string
}

type EditInput = { path: string }`}
          </CodeBlock>
          <p className="mt-4">
            The harness evaluates this policy when an edit is pending. It
            already holds the proposed edit, so the rules only need the facts
            that can change the decision.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            2. Define the conditions
          </h3>
          <CodeBlock>
            {`@Condition({ name: "revision-current" })
class RevisionCurrent extends ConditionContract<EditContext> {
    isSatisfiedBy(edit: EditContext) {
        return edit.readRevision === edit.currentRevision
    }
}

@Condition({ name: "revision-changed" })
class RevisionChanged extends ConditionContract<EditContext> {
    isSatisfiedBy(edit: EditContext) {
        return edit.readRevision !== edit.currentRevision
    }
}`}
          </CodeBlock>

          <h3 className="mt-8 text-[15px] text-ink">
            3. Resolve the action input
          </h3>
          <CodeBlock>
            {`@InputResolver({ name: "edit-input" })
class ResolveEditInput implements InputResolverContract<EditContext, EditInput> {
    async resolve(edit: EditContext): Promise<EditInput> {
        return { path: edit.path }
    }
}`}
          </CodeBlock>
          <p className="mt-4">
            Both actions need the file path. The revision comparison belongs to
            the conditions.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            4. Represent the behaviors as commands
          </h3>
          <CodeBlock>
            {`type EditDirective = {
    type: "apply-edit" | "reconsider-edit"
    path: string
}

@Command({ name: "apply-edit" })
class ApplyEdit implements CommandContract<EditInput, EditDirective> {
    invoke({ path }: EditInput): EditDirective {
        return { type: "apply-edit", path }
    }
}

@Command({ name: "reconsider-edit" })
class ReconsiderEdit implements CommandContract<EditInput, EditDirective> {
    invoke({ path }: EditInput): EditDirective {
        return { type: "reconsider-edit", path }
    }
}`}
          </CodeBlock>
          <p className="mt-4">
            The harness handles these directives. For the first, it attempts the
            pending write against the expected revision. For the second, it
            discards the stale proposal, reads the latest contents, and returns
            them to the model.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            5. Compose the agent&apos;s policy
          </h3>
          <CodeBlock>
            {`const editPolicy: PolicyDefinition = {
    rules: [
        {
            condition: "revision-current",
            inputResolver: "edit-input",
            command: "apply-edit",
        },
        {
            condition: "revision-changed",
            inputResolver: "edit-input",
            command: "reconsider-edit",
        },
    ],
}`}
          </CodeBlock>
          <p className="mt-4">
            These conditions are mutually exclusive. For policies whose
            conditions overlap, Mozaik executes the highest-priority match.
            Another implementation could apply several compatible behaviors,
            such as recording a review request and notifying the reviewer.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            6. Evaluate at the decision point
          </h3>
          <CodeBlock>
            {`const rule = await this.ruleEvaluator.findMatchingRule(policy, state)
if (!rule) {
    return undefined
}

const inputResolver = this.inputResolverRegistry.get(rule.getInput())
if (!inputResolver) {
    throw new Error(\`Input \${rule.getInput()} not found\`)
}

const input = await inputResolver.resolve(state)
const command = this.commandRegistry.get(rule.getCommand())
if (!command) {
    return undefined
}
return await command.invoke(input)`}
          </CodeBlock>
          <p className="mt-4">
            Evaluation finds the rule whose condition holds, resolves that
            rule&apos;s input, and invokes its command. A missing input resolver
            is an error. No matching rule, or a command that is not registered,
            means there is nothing to apply.
          </p>

          <SectionHeading id="example">Example</SectionHeading>
          <p className="mt-4">
            Two agents are moving a function to a new module. The first prepares
            a change to its callers using revision 17. Before it writes, the
            second agent moves the function and commits revision 18. The first
            agent&apos;s policy directs it to reread the file. It discovers that
            one of its planned edits is already present and prepares a smaller
            change.
          </p>
          <p className="mt-4">
            At the next decision point, the agent has read revision 18 and the
            workspace still contains revision 18. The same policy now directs it
            to apply the smaller edit. Its goal, tools, and rule definitions
            stayed the same throughout the task.
          </p>

          <SectionHeading id="consequences">Consequences</SectionHeading>
          <h3 className="mt-6 text-[15px] text-ink">Benefits</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">
                Behaviors can evolve independently.
              </span>{" "}
              A developer can introduce a review requirement through a condition
              and an action while preserving the agent loop.
            </li>
            <li>
              <span className="text-ink">
                One agent can handle more situations.
              </span>{" "}
              A change in the environment, a tool result, or a message from a
              peer can make a different response applicable during the same
              task.
            </li>
            <li>
              <span className="text-ink">
                Decisions can be tested directly.
              </span>{" "}
              A test can supply two revisions and verify the resulting directive
              without running inference or modifying a file.
            </li>
          </ul>
          <h3 className="mt-6 text-[15px] text-ink">Liabilities</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">
                The context must expose the relevant facts.
              </span>{" "}
              An agent that records only the file path cannot recognize that its
              proposed edit is stale.
            </li>
            <li>
              <span className="text-ink">Rules can interact.</span> If an edit
              is both stale and awaiting approval, the policy needs to say
              whether the agent should reconsider it first or seek approval for
              the current proposal.
            </li>
            <li>
              <span className="text-ink">
                Facts can change after evaluation.
              </span>{" "}
              For a shared file, the write itself must check the expected
              revision. A conflict gives the agent a new situation to evaluate.
            </li>
          </ul>

          <SectionHeading id="applicability">Applicability</SectionHeading>
          <p className="mt-4">
            Use Behavior Policy when the same agent should respond differently
            at the same decision point depending on what has happened during
            execution. Typical cases include a coding agent coordinating edits
            with peers, a research agent seeking another source when evidence
            conflicts, and a support agent requesting human review when a
            customer disputes a proposed resolution.
          </p>
          <p className="mt-4">
            The pattern earns its place when these responses have independent
            reasons to change and embedding each one in the loop makes the agent
            harder to extend.
          </p>

          <SectionHeading id="related-patterns">
            Related patterns
          </SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">
                <Link href="/design-patterns/gearbox" className={textLink}>
                  Gearbox
                </Link>
                .
              </span>{" "}
              Holds a pending instruction until the active mode lets it run.
              Behavior Policy can use that pause to decide how the agent should
              respond.
            </li>
            <li>
              <span className="text-ink">Specification.</span> Encapsulates a
              condition such as whether a revision is current. A behavior rule
              connects that condition to an action.
            </li>
            <li>
              <span className="text-ink">Command.</span> Encapsulates the action
              a rule invokes. Several rules can reuse the same command when
              different situations call for the same response.
            </li>
          </ul>

          <SectionHeading id="conclusion">Conclusion</SectionHeading>
          <p className="mt-4">
            A coding agent can prepare a valid edit and still need to reconsider
            it by the time it writes. Behavior Policy gives that change of mind
            an explicit place in the design. The developer defines the
            situations the agent recognizes and the actions available to it. As
            the task unfolds, the agent evaluates those rules again and changes
            how it acts.
          </p>

          <SectionHeading id="sources">References</SectionHeading>
          <p className="mt-4">
            Implementation:{" "}
            <a
              href="https://github.com/jigjoy-ai/mozaik-rule-engine"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Mozaik Rule Engine
            </a>{" "}
            — a TypeScript implementation of the rule engine.
          </p>
          <p className="mt-4">
            Related pattern:{" "}
            <Link href="/design-patterns/gearbox" className={textLink}>
              Gearbox
            </Link>{" "}
            — the steering point at which an agent can consult its rules
            before the next instruction runs.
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
