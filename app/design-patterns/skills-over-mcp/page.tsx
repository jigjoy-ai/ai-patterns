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

const entry = patterns.find((item) => item.slug === "skills-over-mcp")!;
const TITLE = entry.name;
const DESCRIPTION = entry.summary;
const META_DESCRIPTION =
  "Learn the Skills over MCP pattern: publish agent skills on an MCP server so AI agents can discover, load, and verify SKILL.md files when a task needs them.";
const canonical = entry.href;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";
const thumbnailUrl = "/design-patterns/skills-over-mcp/thumbnail.png";
const thumbnailAlt =
  "Three SKILL.md files are published on one MCP server, which delivers them to three agents.";
const classDiagramUrl = "/design-patterns/skills-over-mcp/class-diagram.png";
const classDiagramAlt =
  "Class diagram of the Skills over MCP pattern. Host calls SkillsServer over MCP. SkillsServer offers skills/list, skills/get, and resources/read, and serves any number of SkillEntry objects. Each SkillEntry has a URI and frontmatter and lists one or more SkillFile objects with a URI, digest, and size. Host verifies each SkillFile.";
const sequenceDiagramUrl =
  "/design-patterns/skills-over-mcp/sequence-diagram.png";
const sequenceDiagramAlt =
  "Sequence diagram of loading a skill. The host calls skills/list and receives entries with digests. It gives the model names and descriptions, and the model selects a skill. The host reads SKILL.md with resources/read, verifies its size, digest, and frontmatter, and gives the instructions to the model.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: META_DESCRIPTION,
  keywords: [
    "skills over MCP",
    "agent skills",
    "MCP skills",
    "MCP skills extension",
    "MCP server",
    "SEP-2640",
    "SKILL.md",
    "Model Context Protocol",
    "AI agent design patterns",
    "share skills between AI agents",
    "AI agents",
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
    description: META_DESCRIPTION,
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
    description: META_DESCRIPTION,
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

export default function SkillsOverMcpPage() {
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
        <PatternLabels pattern="skills-over-mcp" />
        <p className="mt-6 text-[13px] text-muted italic">{DESCRIPTION}</p>

        <figure className="mt-10">
          <Image
            src={thumbnailUrl}
            alt={thumbnailAlt}
            width={1680}
            height={778}
            priority
            className="h-auto w-full rounded-lg"
          />
        </figure>

        <div className="mt-10 text-[15px] leading-relaxed text-ink/80">
          <SectionHeading id="intent" className="mt-0">
            Intent
          </SectionHeading>
          <p className="mt-4">
            Publish agent skills on an MCP server, so that any compatible agent
            can discover them and load them when a task needs them.
          </p>
          <SectionHeading id="problem">Problem</SectionHeading>
          <p className="mt-4">
            <Link href="/agent-glossary/skills" className={textLink}>
              Agent skills
            </Link>{" "}
            are folders of files. To use a skill, each agent needs its own copy.
            When the skill changes, every copy has to be updated, and nobody
            knows which agents still follow the old version.
          </p>
          <p className="mt-4">
            The gap is wider when a skill explains how to use the tools of an{" "}
            <Link
              href="/agent-glossary/model-context-protocol"
              className={textLink}
            >
              MCP
            </Link>{" "}
            server. The tools come from the server, but the skill has to be
            found and installed separately.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              How can many agents use the same skill without each keeping a
              copy?
            </span>
          </p>
          <SectionHeading id="solution">Solution</SectionHeading>
          <p className="mt-4">
            Keep the skills on an MCP server and let agents fetch them over the
            connection they already use for tools. Loading happens in three
            steps:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Discover.</span> The host asks the
              server which skills it offers and shows the model only their names
              and descriptions.
            </li>
            <li>
              <span className="text-ink">Load.</span> When a task matches a
              skill, the host reads its{" "}
              <code className="font-mono text-[13px] text-ink">SKILL.md</code>.
              Supporting files are read only if they are needed.
            </li>
            <li>
              <span className="text-ink">Verify.</span> The host checks each
              file against the size and digest that the server listed before
              using it.
            </li>
          </ul>
          <p className="mt-4">
            The server only delivers the skill. The agent still follows the
            instructions on its own side.
          </p>
          <SectionHeading id="structure">Structure</SectionHeading>
          <figure className="my-8">
            <Image
              src={classDiagramUrl}
              alt={classDiagramAlt}
              width={1680}
              height={634}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <SectionHeading id="participants">Participants</SectionHeading>
          <Table
            head={["Participant", "Responsibility"]}
            rows={[
              [
                "Host",
                "The application that runs the agent. Discovers skills, verifies their files, asks for approval, and adds instructions to the context.",
              ],
              [
                "SkillsServer",
                "The MCP server that publishes the skills and returns their files.",
              ],
              [
                "SkillEntry",
                "Describes one skill: its URI, its name and description, and the list of its files.",
              ],
              [
                "SkillFile",
                "One file of the skill, such as SKILL.md, with the digest and size used to verify it.",
              ],
              [
                "Model",
                "Selects a skill by its description and follows its instructions.",
              ],
            ]}
          />
          <SectionHeading id="collaborations">Collaborations</SectionHeading>
          <p className="mt-4">
            The host lists the skills once and reads a skill only after it is
            selected.
          </p>
          <figure className="my-8">
            <Image
              src={sequenceDiagramUrl}
              alt={sequenceDiagramAlt}
              width={1680}
              height={876}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <SectionHeading id="implementation">Implementation</SectionHeading>
          <p className="mt-4">
            The MCP Skills extension,{" "}
            <code className="font-mono text-[13px] text-ink">
              io.modelcontextprotocol/skills
            </code>
            , standardizes this exchange. This is one entry from the{" "}
            <code className="font-mono text-[13px] text-ink">skills/list</code>{" "}
            response of the{" "}
            <a
              href="https://github.com/olaservo/skills-over-mcp-demo"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              demo server
            </a>{" "}
            by{" "}
            <a
              href="https://github.com/olaservo"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Ola Hungerford
            </a>
            , with the text shortened:
          </p>
          <CodeBlock>
            {`{
  "uri": "skill://mcp-glossary/SKILL.md",
  "frontmatter": {
    "name": "mcp-glossary",
    "description": "Define Model Context Protocol terms precisely..."
  },
  "resources": [
    {
      "uri": "skill://mcp-glossary/SKILL.md",
      "digest": "sha256:904935b5...",
      "size": 1928
    }
  ]
}`}
          </CodeBlock>
          <p className="mt-4">
            The entry is enough to offer the skill to the model. The
            instructions arrive later, through{" "}
            <code className="font-mono text-[13px] text-ink">
              resources/read
            </code>
            .
          </p>
          <p className="mt-4">
            Here is the host:{" "}
            <a
              href="https://github.com/Mijura/skills-over-mcp-agent"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              skills-over-mcp-agent
            </a>
            , a small OpenAI agent with no skills of its own that connects to
            this demo server. Ask it to write release notes for v1.2.0, and it
            loads the{" "}
            <code className="font-mono text-[13px] text-ink">
              release-notes-writer
            </code>{" "}
            skill and its template from the server and answers by following
            them. Its README explains how to run both locally.
          </p>
          <SectionHeading id="consequences">Consequences</SectionHeading>
          <p className="mt-4">
            The main benefit is loose coupling. With skills on the filesystem,
            an agent depends on where it runs: every machine, container, and
            sandbox needs the right files at the right path, and changing a
            skill means updating all of them. With skills over MCP, the agent
            depends only on a server address and a protocol.
          </p>
          <p className="mt-4">
            This matters because skills and agents change for different reasons
            and at different speeds. A team can improve a skill without
            rebuilding or redeploying any agent, and can move an agent to
            another environment without moving its skills. The gain is in
            operating many agents, not in reading speed: a local file is still
            faster to read than a remote one.
          </p>
          <h3 className="mt-6 text-[15px] text-ink">Benefits</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Loose coupling.</span> Agents do not
              depend on the filesystem that stores the skills. The server can
              keep them in a folder, a Git repository, or a database, and change
              that without affecting agents.
            </li>
            <li>
              <span className="text-ink">One source.</span> A skill is updated
              in one place, and agents get the new version from the server.
            </li>
            <li>
              <span className="text-ink">Small context.</span> The model sees
              only names and descriptions until it needs a skill.
            </li>
            <li>
              <span className="text-ink">Skills travel with tools.</span> A
              server can deliver its tools together with the instructions for
              using them.
            </li>
          </ul>
          <h3 className="mt-6 text-[15px] text-ink">Liabilities</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Host support.</span> Both sides must
              implement the extension. A host that only calls MCP tools cannot
              discover the skills.
            </li>
            <li>
              <span className="text-ink">Trust.</span> A digest proves that a
              file matches what the server listed, not that its instructions are
              safe. Connect only to servers you trust, and require approval
              before running a skill&apos;s scripts.
            </li>
            <li>
              <span className="text-ink">Availability.</span> If the server is
              down, skills that are not cached cannot be loaded.
            </li>
            <li>
              <span className="text-ink">Changes reach everyone.</span> A bad
              update affects every agent that loads the skill, so skills need
              review and versioning like code.
            </li>
          </ul>
          <SectionHeading id="applicability">Applicability</SectionHeading>
          <p className="mt-4">Use this pattern when:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>Several agents or teams need the same skills.</li>
            <li>Skills change often, and outdated copies cause mistakes.</li>
            <li>An MCP server needs to explain how its tools work together.</li>
          </ul>
          <p className="mt-4">
            For one agent in one repository, a local skills folder is simpler.
          </p>
          <SectionHeading id="related-patterns">
            Related patterns
          </SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">
                <Link href="/design-patterns/llm-gateway" className={textLink}>
                  LLM Gateway
                </Link>
                .
              </span>{" "}
              Also puts a shared interface between agents and what they depend
              on, but for models instead of skills.
            </li>
            <li>
              <span className="text-ink">Registry.</span> The server is a
              well-known place where agents look up skills by URI.
            </li>
            <li>
              <span className="text-ink">Lazy Load.</span> Instructions and
              supporting files are fetched only when they are needed.
            </li>
          </ul>
          <SectionHeading id="sources">References</SectionHeading>
          <p className="mt-4">
            Credit for this pattern goes to{" "}
            <a
              href="https://github.com/olaservo"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Ola Hungerford
            </a>
            , co-author of the MCP Skills extension, and to the Skills Over MCP
            Working Group. Her demo server is the source of the example above.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              Ola Hungerford,{" "}
              <a
                href="https://github.com/olaservo/skills-over-mcp-demo"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                skills-over-mcp-demo
              </a>{" "}
              (demo server)
            </li>
            <li>
              Ola Hungerford,{" "}
              <a
                href="https://www.youtube.com/watch?v=3oHLjC3wZNE"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Skills over MCP
              </a>{" "}
              (talk, Agentic AI Foundation)
            </li>
            <li>
              Peter Alexander, Ola Hungerford, Sambhav Kothari, and Aditya
              Kumar,{" "}
              <a
                href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/seps/2640-skills-extension.md"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                SEP-2640: Skills Extension
              </a>
            </li>
            <li>
              Microsoft Foundry Blog,{" "}
              <a
                href="https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/delivering-agent-skills-over-mcp/4562722"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Delivering Agent Skills Over MCP
              </a>
            </li>
          </ul>
        </div>

        <RelatedLinks pattern="skills-over-mcp" />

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
