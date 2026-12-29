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

const entry = patterns.find((item) => item.slug === "dna")!;
const TITLE = entry.name;
const DESCRIPTION = entry.summary;
const canonical = entry.href;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";
const thumbnailUrl = "/design-patterns/dna/mutation.png";
const ogImageUrl = "/design-patterns/dna/mutation-og.png";
const thumbnailAlt =
  "A DNA helix whose agent applies the edit goes through a mutation. One behavior is changed, and the agent now waits for approval.";
const classDiagramUrl = "/design-patterns/dna/structure.png";
const classDiagramAlt =
  "Class diagram of the DNA pattern. An agent carries DNA. The DNA contains behavior definitions. Each one has a dominance and refers to a behavior, an activator, and a translator.";
const sequenceDiagramUrl = "/design-patterns/dna/mutation-sequence.png";
const sequenceDiagramAlt =
  "Sequence diagram of one check. The harness asks the DNA engine to express a behavior for the situation. The engine asks every activator, lets the translator of the dominant behavior prepare the input, and performs the behavior. The harness carries out the returned directive. It then mutates the DNA, and the same call returns a different behavior.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "agent DNA",
    "DNA pattern",
    "runtime agent behavior",
    "mutation",
    "agent safeguards",
    "agent guardrails",
    "rule engine",
    "agent skills",
    "agent harness",
    "AI agents",
    "Mozaik DNA",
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

export default function DnaPage() {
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
          isPartOf: `${site.url}/patterns`,
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            {
              label: "Patterns",
              href: "/patterns",
            },
            { label: TITLE, href: canonical },
          ]}
        />
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <EmergingTag className="mt-4" />
        <p className="mt-6 text-[13px] text-muted italic">
          {DESCRIPTION}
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
            Make agent behavior enforced by code and swappable at runtime: the model
            can&apos;t skip it, and you can change it without restarting or
            redeploying the agent.
          </p>

          <SectionHeading id="problem">Problem</SectionHeading>
          <p className="mt-4">
            There are two common ways to give an agent its behavior, and each one
            is missing something:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink"><Link href="/agent-glossary/agent-skills" className={textLink}>
                  Skills
                </Link>{" "}
                and prompts are easy to change, but not reliable.</span>{" "}
              The model is probabilistic. It can leave a rule out, or hallucinate
              that it already followed it.
            </li>
            <li>
              <span className="text-ink">Code is reliable, but hard to change.</span>{" "}
              The model can&apos;t skip an <InlineCode>if</InlineCode> statement,
              but the behavior stays fixed until someone edits the code and
              deploys it again.
            </li>
          </ul>
          <p className="mt-4">
            Agents work in situations that change. A release starts, or another
            agent joins the project, and the right behavior is suddenly a
            different one.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              How can an agent&apos;s behavior be reliable and still change at
              runtime?
            </span>
          </p>

          <SectionHeading id="solution">Solution</SectionHeading>
          <p className="mt-4">
            Give the agent a list of behaviors. The list is the agent&apos;s{" "}
            <span className="text-ink">DNA</span>, and each behavior in it says
            when it applies and what the agent does.
          </p>
          <p className="mt-4">
            Before the agent does something important, such as editing a file,
            the harness checks the list. The model doesn&apos;t do the check, so
            it can&apos;t skip a behavior. To change how the agent behaves, you
            change the list, even while the agent is running.
          </p>
          <p className="mt-4">
            Each entry in the list has three parts:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Activator.</span>{" "}
              Decides if the behavior is active in this situation.
            </li>
            <li>
              <span className="text-ink">Translator.</span>{" "}
              Maps the situation to the input the behavior needs.
            </li>
            <li>
              <span className="text-ink">Behavior.</span>{" "}
              What the agent does.
            </li>
          </ul>
          <p className="mt-4">
            Several behaviors can be active at once. The one with the highest{" "}
            <span className="text-ink">dominance</span> is expressed, which
            means the agent performs it.
          </p>
          <SectionHeading id="mutation">Mutation</SectionHeading>
          <p className="mt-4">
            A mutation is a change to the DNA. There are three kinds:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Change a behavior.</span>{" "}
              A release starts, so edits wait for approval instead of being
              applied.
            </li>
            <li>
              <span className="text-ink">Add a behavior.</span>{" "}
              A second agent joins the project, so the first one learns to check
              if a file has changed.
            </li>
            <li>
              <span className="text-ink">Remove a behavior.</span>{" "}
              The second agent leaves, so that check is no longer needed.
            </li>
          </ul>
          <p className="mt-4">
            The next time the harness checks the DNA, the agent behaves in the new
            way. You don&apos;t restart the agent, deploy anything, or hope that
            the model reads a new instruction.
          </p>
          <p className="mt-4">
            You decide who can mutate the DNA: a person, the harness, or the agent
            itself through a tool you give it. Some behaviors should stay
            locked. If the agent could remove the one that asks for approval, it
            would protect nothing.
          </p>

          <SectionHeading id="structure">Structure</SectionHeading>
          <figure className="my-8">
            <Image
              src={classDiagramUrl}
              alt={classDiagramAlt}
              width={1680}
              height={1262}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            The DNA refers to behaviors, activators, and translators by name. That
            keeps it a plain list, which is what makes it easy to mutate.
          </p>

          <SectionHeading id="participants">Participants</SectionHeading>
          <Table
            head={["Participant", "Responsibility"]}
            rows={[
              ["Agent", "Carries the DNA and works on the task."],
              [
                "Harness",
                "Runs the agent. Describes the situation before a step and carries out the result.",
              ],
              [
                "Situation",
                "The facts that matter now: the state, the context, and the event that just happened.",
              ],
              [
                "DNA",
                "The agent's list of behaviors, with the dominance of each one. A mutation changes it at runtime.",
              ],
              ["Activator", "Decides if the behavior is active in this situation."],
              [
                "Translator",
                "Maps the situation to the input the behavior needs.",
              ],
              [
                "Behavior",
                "Does the work, or returns a directive for the harness to carry out.",
              ],
            ]}
          />

          <SectionHeading id="collaborations">Collaborations</SectionHeading>
          <p className="mt-4">
            The model asks to edit a file. Before the edit runs, the harness
            describes the situation: whether the file needs approval, and
            whether it has changed since the agent read it. The engine asks
            every activator, picks the dominant behavior, and lets its translator
            prepare the input. The behavior returns a directive that tells the
            harness how to proceed.
          </p>
          <figure className="my-8">
            <Image
              src={sequenceDiagramUrl}
              alt={sequenceDiagramAlt}
              width={1680}
              height={1182}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            After a mutation, the harness makes the same call and gets a
            different behavior.
          </p>

          <SectionHeading id="implementation">Implementation</SectionHeading>
          <p className="mt-4">
            The example uses{" "}
            <a
              href="https://github.com/jigjoy-ai/mozaik-dna"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Mozaik DNA
            </a>
            , a TypeScript implementation of this pattern.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            1. Describe the situation
          </h3>
          <CodeBlock>
            {`type PendingEdit = {
    path: string
    readRevision: string
    currentRevision: string
    needsApproval: boolean
}

type EditInput = { path: string }`}
          </CodeBlock>
          <p className="mt-4">
            The harness fills in these facts, not the model. If the model could
            say that a file is approved, it could still hallucinate it.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            2. Define the activators
          </h3>
          <CodeBlock>
            {`@Activator({ name: "edit-pending" })
class EditPending extends ActivatorContract<PendingEdit> {
    isSatisfiedBy(edit: PendingEdit) {
        return edit.path.length > 0
    }
}

@Activator({ name: "approval-needed" })
class ApprovalNeeded extends ActivatorContract<PendingEdit> {
    isSatisfiedBy(edit: PendingEdit) {
        return edit.needsApproval
    }
}

@Activator({ name: "revision-changed" })
class RevisionChanged extends ActivatorContract<PendingEdit> {
    isSatisfiedBy(edit: PendingEdit) {
        return edit.readRevision !== edit.currentRevision
    }
}`}
          </CodeBlock>

          <h3 className="mt-8 text-[15px] text-ink">
            3. Translate the situation into input
          </h3>
          <CodeBlock>
            {`@Translator({ name: "edit-input" })
class EditInputTranslator implements TranslatorContract<PendingEdit, EditInput> {
    translate(edit: PendingEdit): EditInput {
        return { path: edit.path }
    }
}`}
          </CodeBlock>
          <p className="mt-4">
            All three behaviors need only the file path, so they share one
            translator.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            4. Define the behaviors
          </h3>
          <CodeBlock>
            {`type EditDirective = {
    type: "apply-edit" | "wait-for-approval" | "reconsider-edit"
    path: string
}

@Behavior({ name: "apply-edit" })
class ApplyEdit implements BehaviorContract<EditInput, EditDirective> {
    perform({ path }: EditInput): EditDirective {
        return { type: "apply-edit", path }
    }
}

@Behavior({ name: "wait-for-approval" })
class WaitForApproval implements BehaviorContract<EditInput, EditDirective> {
    perform({ path }: EditInput): EditDirective {
        return { type: "wait-for-approval", path }
    }
}

@Behavior({ name: "reconsider-edit" })
class ReconsiderEdit implements BehaviorContract<EditInput, EditDirective> {
    perform({ path }: EditInput): EditDirective {
        return { type: "reconsider-edit", path }
    }
}`}
          </CodeBlock>

          <h3 className="mt-8 text-[15px] text-ink">5. Compose the DNA</h3>
          <CodeBlock>
            {`const dna: DnaDefinition = {
    behaviors: [
        {
            behavior: "apply-edit",
            activator: "edit-pending",
            translator: "edit-input",
        },
        {
            behavior: "wait-for-approval",
            activator: "approval-needed",
            translator: "edit-input",
            dominance: 10,
        },
    ],
}`}
          </CodeBlock>
          <p className="mt-4">
            Edits are applied, unless the file needs approval. The behavior with
            the higher dominance wins.
          </p>
          <h3 className="mt-8 text-[15px] text-ink">6. Express a behavior before the step</h3>
          <CodeBlock>
            {`const edit = {
    path: "src/orders.ts",
    readRevision: "17",
    currentRevision: "17",
    needsApproval: false,
}

await expressBehavior(dna, edit)
// { type: "apply-edit", path: "src/orders.ts" }

await expressBehavior(dna, { ...edit, needsApproval: true })
// { type: "wait-for-approval", path: "src/orders.ts" }`}
          </CodeBlock>
          <p className="mt-4">
            The harness carries out the directive: it writes the file, or waits for
            a person. If the DNA names something that isn&apos;t registered, the
            engine throws an error, so a typo never switches a safeguard off
            silently.
          </p>
          <h3 className="mt-8 text-[15px] text-ink">7. Mutate the DNA</h3>
          <p className="mt-4">
            The agent is still running. A release starts, so you{" "}
            <span className="text-ink">change a behavior</span>:
          </p>
          <CodeBlock>
            {`dna.behaviors[0].behavior = "wait-for-approval"

await expressBehavior(dna, edit)
// { type: "wait-for-approval", path: "src/orders.ts" }`}
          </CodeBlock>
          <p className="mt-4">
            It is the same agent and the same edit, but a different behavior. When
            the release is over, you change it back:
          </p>
          <CodeBlock>
            {`dna.behaviors[0].behavior = "apply-edit"

await expressBehavior(dna, edit)
// { type: "apply-edit", path: "src/orders.ts" }`}
          </CodeBlock>
          <p className="mt-4">
            Then a second agent joins and changes the same file. You{" "}
            <span className="text-ink">add a behavior</span> for outdated edits:
          </p>
          <CodeBlock>
            {`dna.behaviors.push({
    behavior: "reconsider-edit",
    activator: "revision-changed",
    translator: "edit-input",
    dominance: 20,
})

await expressBehavior(dna, { ...edit, currentRevision: "18" })
// { type: "reconsider-edit", path: "src/orders.ts" }`}
          </CodeBlock>
          <p className="mt-4">
            When the second agent leaves, you{" "}
            <span className="text-ink">remove the behavior</span>:
          </p>
          <CodeBlock>
            {`dna.behaviors = dna.behaviors.filter(
    ({ behavior }) => behavior !== "reconsider-edit",
)`}
          </CodeBlock>
          <p className="mt-4">
            A new entry can use any behavior, activator, or translator that is
            registered. They are the building blocks, and a mutation combines
            them in a new way.
          </p>

          <SectionHeading id="example">Example</SectionHeading>
          <p className="mt-4">
            A coding agent has been refactoring a project for two hours, and it
            applies its edits by itself. Then the team starts a release.
          </p>
          <p className="mt-4">
            With a skill, someone would tell the agent to stop editing without
            approval, and hope that it remembers. With DNA, the harness changes
            one behavior. The agent&apos;s next edit waits for a person, even if the
            model knows nothing about the release.
          </p>
          <p className="mt-4">
            After the release, the behavior is changed back and the agent continues on
            its own. It never stopped running.
          </p>

          <SectionHeading id="consequences">Consequences</SectionHeading>
          <h3 className="mt-6 text-[15px] text-ink">Benefits</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Behavior changes at runtime.</span>{" "}
              A mutation takes effect at the next check, without a restart.
            </li>
            <li>
              <span className="text-ink">Behavior is reliable.</span>{" "}
              The model can forget or hallucinate, and the active behavior
              still applies.
            </li>
            <li>
              <span className="text-ink">Rich behavior from small parts.</span>{" "}
              The same activators and behaviors can be combined in many ways.
            </li>
            <li>
              <span className="text-ink">Decisions can be tested directly.</span>{" "}
              A test can describe a situation and check the directive without
              calling a model.
            </li>
          </ul>
          <h3 className="mt-6 text-[15px] text-ink">Liabilities</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">DNA works only where the harness checks it.</span>{" "}
              If the agent can also change files through a shell command, that
              path needs the same check.
            </li>
            <li>
              <span className="text-ink">Mutations need rules too.</span>{" "}
              Decide who can mutate what, lock the behaviors that protect something,
              and keep a history, so you know why the agent behaved the way it
              did.
            </li>
            <li>
              <span className="text-ink">The situation must include the relevant facts.</span>{" "}
              If the harness records only the file path, no activator can recognize
              that the file needs approval.
            </li>
            <li>
              <span className="text-ink">Behaviors can overlap.</span>{" "}
              Dominance makes the order explicit, but someone still has to choose
              it.
            </li>
            <li>
              <span className="text-ink">Facts can change after the check.</span>{" "}
              For a shared file, the write itself must also check the expected
              revision.
            </li>
          </ul>

          <SectionHeading id="applicability">Applicability</SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Use DNA</span>{" "}
              when behavior must be followed every time and also change while the
              agent runs: approvals, spending limits, or how agents work
              together.
            </li>
            <li>
              <span className="text-ink">Use a skill</span>{" "}
              for knowledge and judgment, such as how to write a good migration.
            </li>
            <li>
              <span className="text-ink">Use plain code</span>{" "}
              for a rule that never changes.
            </li>
          </ul>

          <SectionHeading id="related-patterns">
            Related patterns
          </SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">
                <Link href="/design-patterns/backlog" className={textLink}>
                  Backlog
                </Link>
                .
              </span>{" "}
              Keeps the instruction in progress visible before it runs, which
              gives the harness something to check.
            </li>
            <li>
              <span className="text-ink">
                <Link href="/design-patterns/gearbox" className={textLink}>
                  Gearbox
                </Link>
                .
              </span>{" "}
              Decides when the next instruction runs. That pause is a good
              moment to check the DNA.
            </li>
            <li>
              <span className="text-ink">Specification.</span> An activator is a
              specification: it answers whether a situation meets a requirement,
              and it can be combined with others.
            </li>
            <li>
              <span className="text-ink">Command.</span> A behavior is a
              command. Several entries in the DNA can use the same one.
            </li>
          </ul>

          <SectionHeading id="conclusion">Conclusion</SectionHeading>
          <p className="mt-4">
            A skill can change, but the model can skip it. Code can&apos;t be
            skipped, but it is hard to change. DNA gives you both: behaviors
            that are always followed, and mutations that change them while the
            agent runs.
          </p>

          <SectionHeading id="sources">References</SectionHeading>
          <p className="mt-4">
            Implementation:{" "}
            <a
              href="https://github.com/jigjoy-ai/mozaik-dna"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Mozaik DNA
            </a>
            , the TypeScript engine used in this article.
          </p>
        </div>

        <RelatedLinks pattern="dna" />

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
