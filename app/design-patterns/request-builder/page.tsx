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

const entry = patterns.find((item) => item.slug === "request-builder")!;
const TITLE = entry.name;
const DESCRIPTION = entry.summary;
const canonical = entry.href;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";
const thumbnailUrl = "/design-patterns/request-builder/thumbnail.png";
const thumbnailAlt =
  "Reasoning effort, prompt caching, and a new feature are separate capabilities that a request builder combines into one request.";
const imageUrl = "/design-patterns/request-builder/class-diagram.png";
const imageAlt =
  "Class diagram of the Request Builder pattern. RequestBuilder composes any number of Capability objects and builds an AnthropicRequest. ReasoningEffort, PromptCaching, and WithoutThinking implement Capability.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "Request Builder pattern",
    "model capabilities",
    "LLM request builder",
    "specification pattern",
    "builder pattern",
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

export default function RequestBuilderPage() {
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
        <PatternLabels pattern="request-builder" />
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
            Represent each model feature as a separate object that knows how to
            add itself to a request and when it is supported, so that new
            features can be added without changing a shared contract.
          </p>

          <SectionHeading id="problem">Problem</SectionHeading>
          <p className="mt-4">
            Language models gain new features often: reasoning effort, prompt
            caching, new ways to control thinking. When one common request has
            to describe all of them, every new feature changes that request, and
            clients wait until it does.
          </p>
          <p className="mt-4">
            Support also differs between models, and features can affect each
            other. Claude Haiku 5.5 can run with thinking disabled, but not at
            the highest effort levels. Claude Opus 5.6 does not allow it at all.
            These rules easily end up scattered across the application.
          </p>

          <SectionHeading id="solution">Solution</SectionHeading>
          <p className="mt-4">
            Make each feature a capability. A capability has two
            responsibilities:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Apply.</span> It adds its own fields to
              the request, in the provider&apos;s format.
            </li>
            <li>
              <span className="text-ink">Check.</span> It decides whether the
              finished request is valid for the chosen model.
            </li>
          </ul>
          <p className="mt-4">
            A builder starts with a basic request and adds the capabilities that
            the client selects. It checks them after all of them have been
            applied, so invalid combinations are found before the request is
            sent.
          </p>

          <SectionHeading id="structure">Structure</SectionHeading>
          <p className="mt-4">
            The diagram shows three capabilities for Anthropic models. The Model
            type that capabilities are checked against is omitted.
          </p>
          <figure className="my-8">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={555}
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
                    Capability
                    <span className="mt-1 block font-mono text-[12px] text-muted">
                      Capability
                    </span>
                  </th>
                  <td className="py-3">
                    Declares how a feature is applied to a request and checked.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Concrete Capability
                    <span className="mt-1 block font-mono text-[12px] text-muted">
                      ReasoningEffort, PromptCaching, WithoutThinking
                    </span>
                  </th>
                  <td className="py-3">
                    Adds one feature in the provider&apos;s format and knows its
                    rules.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Request Builder
                    <span className="mt-1 block font-mono text-[12px] text-muted">
                      RequestBuilder
                    </span>
                  </th>
                  <td className="py-3">
                    Combines the selected capabilities and rejects a request
                    that is not supported.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Model
                    <span className="mt-1 block font-mono text-[12px] text-muted">
                      Model
                    </span>
                  </th>
                  <td className="py-3">Describes what a model supports.</td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Request
                    <span className="mt-1 block font-mono text-[12px] text-muted">
                      AnthropicRequest
                    </span>
                  </th>
                  <td className="py-3">
                    The finished request, ready to send to the provider.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <SectionHeading id="implementation">Implementation</SectionHeading>
          <p className="mt-4">
            The following TypeScript is a sketch. The{" "}
            <code className="font-mono text-[13px] text-ink">Message</code> type
            and the call to the provider are omitted.
          </p>
          <p className="mt-4">
            A capability receives a request and returns a new one. Its check
            also receives the whole request, because support can depend on other
            features.
          </p>
          <CodeBlock>
            {`interface Capability<Request> {
  applyTo(request: Request): Request;
  isSupported(request: Request, model: Model): boolean;
}

interface Model {
  id: string;
  efforts: string[];
  canDisableThinking: boolean;
}`}
          </CodeBlock>
          <p className="mt-4">
            The builder does not know any specific feature.
          </p>
          <CodeBlock>
            {`class RequestBuilder<Request> {
  private capabilities: Capability<Request>[] = [];

  constructor(
    private model: Model,
    private base: Request,
  ) {}

  with(capability: Capability<Request>): this {
    this.capabilities.push(capability);
    return this;
  }

  build(): Request {
    const request = this.capabilities.reduce(
      (current, capability) => capability.applyTo(current),
      this.base,
    );

    for (const capability of this.capabilities) {
      if (!capability.isSupported(request, this.model)) {
        throw new Error(
          \`\${capability.constructor.name} is not supported by \${this.model.id} in this request\`,
        );
      }
    }

    return request;
  }
}`}
          </CodeBlock>
          <p className="mt-4">
            Each capability keeps its fields and rules together.{" "}
            <code className="font-mono text-[13px] text-ink">
              WithoutThinking
            </code>{" "}
            checks both the model and the effort level.
          </p>
          <CodeBlock>
            {`interface AnthropicRequest {
  model: string;
  max_tokens: number;
  messages: Message[];
  output_config?: { effort: string };
  thinking?: { type: "disabled" };
  cache_control?: { type: "ephemeral" };
}

class ReasoningEffort implements Capability<AnthropicRequest> {
  constructor(private level: string) {}

  applyTo(request: AnthropicRequest): AnthropicRequest {
    return { ...request, output_config: { effort: this.level } };
  }

  isSupported(_request: AnthropicRequest, model: Model): boolean {
    return model.efforts.includes(this.level);
  }
}

class WithoutThinking implements Capability<AnthropicRequest> {
  applyTo(request: AnthropicRequest): AnthropicRequest {
    return { ...request, thinking: { type: "disabled" } };
  }

  isSupported(request: AnthropicRequest, model: Model): boolean {
    const effort = request.output_config?.effort ?? "medium";
    return model.canDisableThinking && !["xhigh", "max"].includes(effort);
  }
}`}
          </CodeBlock>
          <p className="mt-4">The client chooses the capabilities it needs:</p>
          <CodeBlock>
            {`const request = new RequestBuilder<AnthropicRequest>(haiku, {
  model: haiku.id,
  max_tokens: 4096,
  messages,
})
  .with(new ReasoningEffort("low"))
  .with(new PromptCaching())
  .build();`}
          </CodeBlock>
          <p className="mt-4">
            Suppose that prompt caching was released after this code was
            written. Supporting it means adding one class.{" "}
            <code className="font-mono text-[13px] text-ink">
              RequestBuilder
            </code>
            , the other capabilities, and other providers stay the same. In this
            sketch, the provider&apos;s request type also gains a field; an SDK
            usually supplies that type.
          </p>
          <CodeBlock>
            {`class PromptCaching implements Capability<AnthropicRequest> {
  applyTo(request: AnthropicRequest): AnthropicRequest {
    return { ...request, cache_control: { type: "ephemeral" } };
  }

  isSupported(): boolean {
    return true;
  }
}`}
          </CodeBlock>
          <p className="mt-4">
            The request type also separates providers. An OpenAI capability
            works with a different request type, so the compiler rejects it
            here.
          </p>

          <SectionHeading id="consequences">Consequences</SectionHeading>
          <h3 className="mt-6 text-[15px] text-ink">Benefits</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Less feature lag.</span> A new feature
              is a new class, not a change to a contract shared by all
              providers. An application can add one itself, without waiting for
              a library.
            </li>
            <li>
              <span className="text-ink">Rules in one place.</span> A
              feature&apos;s fields and its support rules are kept together and
              can be tested alone.
            </li>
            <li>
              <span className="text-ink">Early errors.</span> Unsupported
              features and invalid combinations are found before the request is
              sent.
            </li>
            <li>
              <span className="text-ink">Free composition.</span> Clients
              combine only the features they need, without a class for every
              model.
            </li>
          </ul>
          <h3 className="mt-6 text-[15px] text-ink">Liabilities</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Provider coupling.</span> A capability
              belongs to one provider. Changing providers means choosing
              different capabilities.
            </li>
            <li>
              <span className="text-ink">Rules can become outdated.</span>{" "}
              Someone has to write each capability and keep its rules correct.
              An outdated rule can reject a valid request or allow an invalid
              one.
            </li>
            <li>
              <span className="text-ink">Overlapping capabilities.</span> Two
              capabilities can write the same field. In this sketch, the last
              one wins.
            </li>
            <li>
              <span className="text-ink">More code for simple cases.</span> If
              an application uses only a few stable features, separate objects
              add little.
            </li>
          </ul>

          <SectionHeading id="applicability">Applicability</SectionHeading>
          <p className="mt-4">Use this pattern when:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>New provider features matter soon after release.</li>
            <li>
              Support for features differs between models, or features affect
              each other.
            </li>
            <li>
              Applications need to add features that the library does not
              provide yet.
            </li>
          </ul>

          <SectionHeading id="alternative">Alternative</SectionHeading>
          <p className="mt-4">
            <Link href="/design-patterns/llm-gateway" className={textLink}>
              LLM Gateway
            </Link>{" "}
            places all providers behind one common request. Clients can change
            providers more easily, but a new feature has to wait until the
            common contract supports it.
          </p>
          <p className="mt-4">
            Prefer LLM Gateway when a uniform interface matters most. Prefer
            Request Builder when early access to model features does.
          </p>

          <SectionHeading id="related-patterns">
            Related patterns
          </SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Builder.</span> Assembles the request
              step by step. Here the steps are objects, so new ones can be added
              without changing the builder.
            </li>
            <li>
              <span className="text-ink">Specification.</span> A
              capability&apos;s check is a rule about whether a request is valid
              for a model.
            </li>
            <li>
              <span className="text-ink">Decorator.</span> Also adds behavior by
              composition, but wraps an object at runtime. A capability only
              changes the request while it is being built.
            </li>
            <li>
              <span className="text-ink">Abstract Factory.</span> Can create
              matching features for each provider, but every new feature adds a
              method to the factory and to every provider.
            </li>
          </ul>

          <SectionHeading id="sources">References</SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              Erich Gamma, Richard Helm, Ralph Johnson, and John Vlissides,{" "}
              <em>
                Design Patterns: Elements of Reusable Object-Oriented Software
              </em>{" "}
              (Abstract Factory, Builder, Decorator)
            </li>
            <li>
              Eric Evans and Martin Fowler, <em>Specifications</em>
            </li>
          </ul>
        </div>

        <RelatedLinks pattern="request-builder" />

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
