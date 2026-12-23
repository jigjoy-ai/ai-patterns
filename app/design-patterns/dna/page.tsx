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

const entry = patterns.find((item) => item.slug === "dna")!;
const TITLE = entry.name;
const DESCRIPTION = entry.summary;
const canonical = entry.href;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";
const thumbnailUrl = "/design-patterns/dna/thumbnail.png";
const ogImageUrl = "/design-patterns/dna/thumbnail-og.png";
const thumbnailAlt =
  "A situation, the file is protected, activates one gene in a DNA helix. The active gene leads to a behavior: wait for approval.";
const classDiagramUrl = "/design-patterns/dna/class-diagram.png";
const classDiagramAlt =
  "Class diagram of the DNA pattern. An agent carries DNA. The DNA contains genes, and each gene has a dominance and refers to an activator, a translator, and a behavior.";
const sequenceDiagramUrl = "/design-patterns/dna/sequence-diagram.png";
const sequenceDiagramAlt =
  "Sequence diagram of one check. The harness asks the DNA engine to express a gene for the situation. The engine asks every activator, lets the translator of the dominant gene prepare the input, and performs its behavior. The harness carries out the returned directive and asks again in the new situation.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "agent DNA",
    "DNA pattern",
    "epigenetics for AI agents",
    "deterministic agent rules",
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
        <p className="mt-6 text-[13px] text-muted italic">
          Also known as Epigenetics. {DESCRIPTION}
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
            Hardcode the rules an agent must follow as genes in its DNA. The model can&apos;t skip them, and they change only through mutation.
          </p>

          <SectionHeading id="problem">Problem</SectionHeading>
          <p className="mt-4">
            We give agents rules through{" "}
            <Link href="/agent-glossary/agent-skills" className={textLink}>
              skills
            </Link>{" "}
            and prompts. A skill can say: &ldquo;Never edit a protected file
            without approval.&rdquo;
          </p>
          <p className="mt-4">
            But a skill is only text, and the model is probabilistic. Most of the
            time it follows the rule. Sometimes it leaves it out, or
            hallucinates that the approval was already given. Then the protected
            file is changed, and nothing stopped it.
          </p>
          <p className="mt-4">
            Writing the rule in capital letters makes a mistake less likely, but
            still possible. For some rules, &ldquo;most of the time&rdquo; is
            not enough.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              How can you give an agent rules that it can&apos;t skip?
            </span>
          </p>

          <SectionHeading id="solution">Solution</SectionHeading>
          <p className="mt-4">
            Take the rules that must always hold out of the prompt and hardcode
            them. Each rule becomes a <span className="text-ink">gene</span>,
            and all the genes together are the agent&apos;s{" "}
            <span className="text-ink">DNA</span>. The harness checks the DNA
            before every step you want to guard, so the model doesn&apos;t
            decide whether a rule applies.
          </p>
          <p className="mt-4">
            A gene has three parts:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Activator.</span> Decides if the gene
              is active in this situation.
            </li>
            <li>
              <span className="text-ink">Translator.</span> Maps the situation
              to the input the behavior needs.
            </li>
            <li>
              <span className="text-ink">Behavior.</span> What the agent does.
            </li>
          </ul>
          <p className="mt-4">
            Several genes can be active at once. The one with the highest{" "}
            <span className="text-ink">dominance</span> is expressed, which
            means its behavior is performed.
          </p>
          <p className="mt-4">
            The agent still adapts. Cells in your body carry the same DNA, yet a
            nerve cell and a skin cell behave differently, because different
            genes are active in them. In the same way, the situation switches an
            agent&apos;s genes on and off while its DNA stays the same.
          </p>
          <h3 className="mt-6 text-[15px] text-ink">Mutation</h3>
          <p className="mt-4">
            The only way to change the behavior is to change the DNA: add,
            change, or remove a gene. That is a mutation. It is a change in
            code, so you can review it, test it, and see it in the history. The
            agent can&apos;t mutate its own DNA unless you allow it.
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
            A gene refers to its activator, translator, and behavior by name.
            That keeps the DNA plain data that you can read, review, and
            version.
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
              ["DNA", "All the genes the agent carries. Changes only through mutation."],
              [
                "Gene",
                "One hardcoded rule. Its dominance decides which gene is expressed when several are active.",
              ],
              ["Activator", "Decides if the gene is active in this situation."],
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
            every activator, picks the dominant gene, and lets its translator
            prepare the input. The behavior returns a directive that tells the
            harness how to proceed.
          </p>
          <figure className="my-8">
            <Image
              src={sequenceDiagramUrl}
              alt={sequenceDiagramAlt}
              width={1680}
              height={1090}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            When a person approves the edit, the situation is new, so the
            harness checks the DNA again.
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

          <h3 className="mt-8 text-[15px] text-ink">
            5. Compose the DNA
          </h3>
          <CodeBlock>
            {`const dna: DnaDefinition = {
    genes: [
        {
            activator: "edit-pending",
            translator: "edit-input",
            behavior: "apply-edit",
        },
        {
            activator: "approval-needed",
            translator: "edit-input",
            behavior: "wait-for-approval",
            dominance: 10,
        },
        {
            activator: "revision-changed",
            translator: "edit-input",
            behavior: "reconsider-edit",
            dominance: 20,
        },
    ],
}`}
          </CodeBlock>
          <p className="mt-4">
            An outdated edit is the most dominant. If it also needs approval,
            the agent reconsiders it first, so nobody is asked to approve a
            change that is already out of date.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            6. Express the gene before the step
          </h3>
          <CodeBlock>
            {`const edit = {
    path: "src/orders.ts",
    readRevision: "17",
    currentRevision: "17",
    needsApproval: false,
}

await expressGene(dna, edit)
// { type: "apply-edit", path: "src/orders.ts" }

await expressGene(dna, { ...edit, needsApproval: true })
// { type: "wait-for-approval", path: "src/orders.ts" }

await expressGene(dna, { ...edit, needsApproval: true, currentRevision: "18" })
// { type: "reconsider-edit", path: "src/orders.ts" }`}
          </CodeBlock>
          <p className="mt-4">
            The harness carries out the directive: it writes the file, waits for
            a person, or gives the latest contents back to the model. If a gene
            names something that isn&apos;t registered, the engine throws an
            error. A safeguard should never be skipped silently.
          </p>

          <SectionHeading id="example">Example</SectionHeading>
          <p className="mt-4">
            A coding agent has been refactoring a project for two hours. It needs
            to change the payment settings, a protected file. A skill told it to
            ask for approval, but that was a long time ago, and the model calls
            the edit tool directly.
          </p>
          <p className="mt-4">
            It doesn&apos;t matter that the model forgot. The gene for protected
            files is active, so the harness holds the edit and asks a person.
            After the approval, the gene is no longer active and the same edit
            goes through.
          </p>
          <p className="mt-4">
            Later the team decides that a small change to the settings no longer
            needs approval. They don&apos;t rewrite a prompt and hope. They
            mutate the gene, test it, and merge the change.
          </p>

          <SectionHeading id="consequences">Consequences</SectionHeading>
          <h3 className="mt-6 text-[15px] text-ink">Benefits</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Rules don&apos;t depend on the model.</span>{" "}
              The model can forget a rule or hallucinate, and the rule still
              holds.
            </li>
            <li>
              <span className="text-ink">Behavior changes on purpose.</span>{" "}
              Every change is a mutation that you can review and undo.
            </li>
            <li>
              <span className="text-ink">
                Decisions can be tested directly.
              </span>{" "}
              A test can describe a situation and check the directive without
              calling a model.
            </li>
          </ul>
          <h3 className="mt-6 text-[15px] text-ink">Liabilities</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">
                A gene protects only where the harness checks it.
              </span>{" "}
              If the agent can also change files through a shell command, that
              path needs the same check.
            </li>
            <li>
              <span className="text-ink">
                The agent must not be able to edit its own DNA by accident.
              </span>{" "}
              A coding agent can write files, so keep the DNA outside the files
              it can change, or require approval for them.
            </li>
            <li>
              <span className="text-ink">
                The situation must include the relevant facts.
              </span>{" "}
              If the harness records only the file path, no gene can recognize
              that the file is protected.
            </li>
            <li>
              <span className="text-ink">Hardcoded means less flexible.</span>{" "}
              A gene handles only the situations you described. It won&apos;t
              guess what you meant.
            </li>
            <li>
              <span className="text-ink">Genes can overlap.</span> Dominance
              makes the order explicit, but someone still has to choose it.
            </li>
            <li>
              <span className="text-ink">
                Facts can change after the check.
              </span>{" "}
              For a shared file, the write itself must also check the expected
              revision.
            </li>
          </ul>

          <SectionHeading id="applicability">Applicability</SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Use DNA</span> for rules that must
              always hold: approvals, spending limits, protected files, or who
              the agent may contact.
            </li>
            <li>
              <span className="text-ink">Use a skill</span> for knowledge and
              judgment, such as how to write a good migration.
            </li>
          </ul>
          <p className="mt-4">
            The two work together. A skill can explain why a file is protected,
            and DNA makes sure the agent waits.
          </p>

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
              gives the genes something to check.
            </li>
            <li>
              <span className="text-ink">
                <Link href="/design-patterns/gearbox" className={textLink}>
                  Gearbox
                </Link>
                .
              </span>{" "}
              Decides when the next instruction runs. A gene can use that pause
              to decide what the agent should do.
            </li>
            <li>
              <span className="text-ink">Specification.</span> An activator is a
              specification: it answers whether a situation meets a requirement,
              and it can be combined with others.
            </li>
            <li>
              <span className="text-ink">Command.</span> A behavior is a
              command. Several genes can use the same one.
            </li>
          </ul>

          <SectionHeading id="conclusion">Conclusion</SectionHeading>
          <p className="mt-4">
            A skill tells the agent what it should do. DNA defines what it will
            do. The model stays free to think, the rules stay fixed, and only a
            mutation can change them.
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
