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

const entry = patterns.find((item) => item.slug === "rule-of-two")!;
const TITLE = entry.name;
const DESCRIPTION = entry.summary;
const canonical = entry.href;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";
const thumbnailUrl = "/design-patterns/rule-of-two/thumbnail.png";
const ogImageUrl = "/design-patterns/rule-of-two/thumbnail-og.png";
const thumbnailAlt =
  "A session already reads untrusted input and accesses sensitive systems, so it holds two of three properties. The next call, send_email, would take external action and add the third, so the Rule of Two stops it and asks a human for approval.";
const flowImageUrl = "/design-patterns/rule-of-two/flow.png";
const flowImageAlt =
  "A tool call is checked: does it add a third property? If not, it is executed. If it does, a human approves it and it is executed, or rejects it and it is skipped.";
const classDiagramUrl = "/design-patterns/rule-of-two/class-diagram.png";
const classDiagramAlt =
  "Class diagram of the Rule of Two pattern. RuleOfTwoGuard checks a ToolCall with check(call), which returns allow or skip. It holds a Session with the acquired properties, uses a PropertyClassifier to find the property a call would add, and asks an ApprovalGate for approval.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "rule of two",
    "agent security",
    "prompt injection",
    "human in the loop",
    "AI agent safety",
    "agent harness",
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

export default function RuleOfTwoPage() {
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
        <PatternLabels pattern="rule-of-two" />
        <p className="mt-6 text-[13px] text-muted italic">{DESCRIPTION}</p>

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
            Prevent prompt injection from escalating into a full compromise by
            limiting how many dangerous properties a single agent session can
            hold at the same time.
          </p>

          <SectionHeading id="problem">Problem</SectionHeading>
          <p className="mt-4">
            An agent session acquires capabilities as it works. It reads an
            email, which means it now processes untrusted input. It queries a
            database, which means it now has access to a sensitive system. It
            sends a reply, which means it can now change state in the outside
            world.
          </p>
          <p className="mt-4">
            Each capability is useful on its own. The danger is the combination.
            An agent that reads untrusted input, has access to sensitive systems,
            and can take external actions is one prompt injection away from being
            fully compromised: the attacker supplies the input, the agent has the
            access, and the agent can act on it.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              How can a harness let an agent use any of these capabilities
              without allowing all three at once?
            </span>
          </p>

          <SectionHeading id="solution">Solution</SectionHeading>
          <p className="mt-4">
            Track three properties for every agent session:
          </p>
          <Table
            head={["Property", "What it means"]}
            rows={[
              [
                "Reads untrusted input",
                "The session has processed data from an external source that the operator does not control: an email, a web page, a user upload, a third-party API response.",
              ],
              [
                "Accesses sensitive systems",
                "The session has connected to a system that holds private data or controls infrastructure: a database, a secret store, an internal API, a cloud control plane.",
              ],
              [
                "Takes external action",
                "The session has done something visible outside itself: sent a message, written a file, called a mutating API, deployed code.",
              ],
            ]}
          />
          <p className="mt-4">
            Allow at most two of the three. Before each tool call, the harness
            checks which properties the session already holds. If executing the
            call would add the third, the harness stops and asks a human to
            approve it.
          </p>
          <figure className="my-8">
            <Image
              src={flowImageUrl}
              alt={flowImageAlt}
              width={1680}
              height={476}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            The name comes from{" "}
            <a
              href="https://ai.meta.com/blog/practical-ai-agent-security/"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Meta&apos;s practical guide to AI agent security
            </a>
            , which states the rule but leaves implementation to the builder.
          </p>

          <SectionHeading id="structure">Structure</SectionHeading>
          <figure className="my-8">
            <Image
              src={classDiagramUrl}
              alt={classDiagramAlt}
              width={1680}
              height={1010}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <SectionHeading id="participants">Participants</SectionHeading>
          <Table
            head={["Participant", "Responsibility"]}
            rows={[
              [
                "Session",
                "Holds the set of properties the agent has acquired so far.",
              ],
              [
                "PropertyClassifier",
                "Given a tool call, returns which property it would add. A call can add at most one property.",
              ],
              [
                "RuleOfTwoGuard",
                "Checks the session's property count before each tool call. If the count would reach three, blocks the call and requests human approval.",
              ],
              [
                "ApprovalGate",
                "Presents the blocked call to a human and waits for a decision. On approval, the call proceeds and the third property is recorded. On rejection, the call is skipped and the agent continues.",
              ],
            ]}
          />

          <SectionHeading id="collaborations">Collaborations</SectionHeading>
          <p className="mt-4">
            The harness intercepts each tool call before execution. The guard
            asks the classifier which property the call would add, checks
            whether the session already holds two, and either lets the call
            through or routes it to the approval gate.
          </p>
          <p className="mt-4">
            After a human approves a blocked call, the session records the third
            property and the call executes normally. The guard does not block
            further calls in the same session: the human has accepted the risk
            for this session.
          </p>

          <SectionHeading id="implementation">Implementation</SectionHeading>
          <p className="mt-4">
            Define the three properties and a classifier that maps tool calls to
            them.
          </p>
          <CodeBlock>
{`type Property =
  | "reads_untrusted_input"
  | "accesses_sensitive_system"
  | "takes_external_action"

type ToolCall = {
  name: string
  parameters: Record<string, unknown>
}

type PropertyClassifier = (call: ToolCall) => Property | null`}
          </CodeBlock>
          <p className="mt-4">
            A simple classifier maps tool names to properties. A real system
            might inspect parameters or use a more granular mapping.
          </p>
          <CodeBlock>
{`const classifyByToolName: PropertyClassifier = (call) => {
  const untrusted = ["read_email", "fetch_url", "read_upload"]
  const sensitive = ["query_db", "read_secret", "list_users"]
  const external  = ["send_email", "write_file", "deploy", "call_api"]

  if (untrusted.includes(call.name)) return "reads_untrusted_input"
  if (sensitive.includes(call.name)) return "accesses_sensitive_system"
  if (external.includes(call.name))  return "takes_external_action"
  return null
}`}
          </CodeBlock>
          <p className="mt-4">
            The session tracks which properties have been acquired.
          </p>
          <CodeBlock>
{`class Session {
  readonly properties = new Set<Property>()

  has(property: Property): boolean {
    return this.properties.has(property)
  }

  acquire(property: Property): void {
    this.properties.add(property)
  }

  get count(): number {
    return this.properties.size
  }
}`}
          </CodeBlock>
          <p className="mt-4">
            The guard sits between the agent and tool execution.
          </p>
          <CodeBlock>
{`type Approval = "approved" | "rejected"
type ApprovalGate = (call: ToolCall, reason: string) => Promise<Approval>

class RuleOfTwoGuard {
  constructor(
    private session: Session,
    private classify: PropertyClassifier,
    private requestApproval: ApprovalGate,
  ) {}

  async check(call: ToolCall): Promise<"allow" | "skip"> {
    const property = this.classify(call)
    if (!property) return "allow"

    if (this.session.has(property)) return "allow"

    if (this.session.count < 2) {
      this.session.acquire(property)
      return "allow"
    }

    // Would be the third property. Ask a human.
    const decision = await this.requestApproval(
      call,
      \`This call would add "\${property}" as a third property.\`,
    )

    if (decision === "approved") {
      this.session.acquire(property)
      return "allow"
    }

    return "skip"
  }
}`}
          </CodeBlock>

          <SectionHeading id="example">Example</SectionHeading>
          <p className="mt-4">
            An agent processes a support ticket. It reads the customer&apos;s
            email (untrusted input) and queries the order database (sensitive
            system). Two properties, no intervention needed.
          </p>
          <CodeBlock>
{`const session = new Session()
const guard = new RuleOfTwoGuard(session, classifyByToolName, requestApproval)

await guard.check({ name: "read_email", parameters: { id: "msg-42" } })
// → "allow", session: { reads_untrusted_input }

await guard.check({ name: "query_db", parameters: { sql: "SELECT ..." } })
// → "allow", session: { reads_untrusted_input, accesses_sensitive_system }`}
          </CodeBlock>
          <p className="mt-4">
            The agent now wants to send a reply. That would add the third
            property. The guard blocks the call and asks a human.
          </p>
          <CodeBlock>
{`await guard.check({ name: "send_email", parameters: { to: "customer@..." } })
// → guard calls requestApproval()
// → human sees: "send_email would add 'takes_external_action' as a third property"
// → human approves
// → "allow", session: { reads_untrusted_input, accesses_sensitive_system, takes_external_action }`}
          </CodeBlock>
          <p className="mt-4">
            If the email had contained a prompt injection telling the agent to
            forward all customer data to an external address, the guard would
            still have stopped at the same point. The human would see the
            suspicious{" "}
            <InlineCode>send_email</InlineCode> call and reject it.
          </p>

          <SectionHeading id="consequences">Consequences</SectionHeading>
          <p className="mt-4">
            The guard reduces the attack surface of prompt injection. An
            attacker who controls untrusted input cannot reach a sensitive
            system and take an external action in the same session without human
            approval.
          </p>
          <p className="mt-4">
            The trade-off is friction. Sessions that legitimately need all three
            properties require a human to approve the transition. The guard
            cannot distinguish a legitimate third-property call from a malicious
            one; it can only surface the call for review.
          </p>
          <p className="mt-4">
            Two properties can still cause harm. As{" "}
            <a
              href="https://simonwillison.net/2025/Nov/2/new-prompt-injection-papers/"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Simon Willison notes
            </a>
            , an agent that reads untrusted input and takes external action can
            be tricked into sending data it has already seen, even without
            access to a separate sensitive system. The Rule of Two reduces the
            blast radius; it does not eliminate prompt injection as a threat.
          </p>

          <SectionHeading id="applicability">Applicability</SectionHeading>
          <p className="mt-4">
            Use Rule of Two when an agent has access to tools that span all
            three properties and runs in an environment where untrusted input is
            possible. The pattern is most useful when the harness already
            intercepts tool calls, since the guard hooks into that interception
            point.
          </p>
          <p className="mt-4">
            If the agent only ever holds one or two properties by design (for
            example, a read-only research agent), the guard adds overhead with
            no benefit. If every call needs all three properties, the guard
            fires on every call and becomes a blanket approval gate rather than
            a targeted check.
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
              Controls how the agent loop advances. The Rule of Two guard is a
              specific condition that can shift the Gearbox into manual mode,
              holding a tool call until a human approves it.
            </li>
            <li>
              <span className="text-ink">
                <Link href="/design-patterns/dna" className={textLink}>
                  DNA
                </Link>
                .
              </span>{" "}
              Changes the agent&apos;s behavior at runtime. The property
              classifier can be expressed as part of the agent&apos;s DNA, so
              different sessions can use different classifications without
              changing the guard.
            </li>
            <li>
              <span className="text-ink">Human-in-the-Loop (HITL).</span> The
              approval gate is a specific application of HITL, scoped to the
              moment when a session would acquire its third property.
            </li>
          </ul>

          <SectionHeading id="conclusion">Conclusion</SectionHeading>
          <p className="mt-4">
            An agent session becomes dangerous when it can read untrusted input,
            access sensitive systems, and take external action all at once. Any
            two of the three are manageable. The third is where prompt injection
            becomes a full compromise.
          </p>
          <p className="mt-4">
            The Rule of Two does not make the agent safe. It makes the moment
            of escalation visible. A human sees the exact call that would cross
            the line and decides whether to allow it. That decision point is
            the difference between an agent that can be hijacked silently and
            one that cannot.
          </p>

          <SectionHeading id="sources">References</SectionHeading>
          <p className="mt-4">
            <a
              href="https://ai.meta.com/blog/practical-ai-agent-security/"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              A practical guide to building more secure AI agents
            </a>{" "}
            (Meta, October 2025) introduced the Rule of Two as a principle for
            agent security. The implementation in this pattern is one way to
            enforce it; other approaches are possible.
          </p>
          <p className="mt-4">
            <a
              href="https://simonwillison.net/2025/Nov/2/new-prompt-injection-papers/"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Simon Willison&apos;s analysis
            </a>{" "}
            of prompt injection research notes that even two properties can be
            exploited. The Rule of Two is a mitigation, not a fix.
          </p>
        </div>

        <RelatedLinks pattern="rule-of-two" />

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
