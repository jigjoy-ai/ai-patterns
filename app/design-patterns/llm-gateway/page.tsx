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

const entry = patterns.find(
  (item) => item.slug === "llm-gateway",
)!;
const TITLE = entry.name;
const DESCRIPTION = entry.summary;
const canonical = entry.href;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";
const thumbnailUrl = "/design-patterns/llm-gateway/thumbnail.png";
const thumbnailAlt =
  "A client sends an inference request to an LLM gateway, which routes it to OpenAI, Anthropic, or Gemini.";
const imageUrl = "/design-patterns/llm-gateway/class-diagram.png";
const imageAlt =
  "Class diagram of the LLM gateway. DefaultInferenceRunner implements InferenceRunner, selects GenerativeModel instances, and validates requests with InferenceRequestValidator. Each GenerativeModel has one InferenceEndpoint. OpenAIResponses and AnthropicMessages implement InferenceEndpoint, which delegates translation to InferenceEndpointMapper.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "multi-provider LLM gateway",
    "LLM adapter",
    "inference gateway",
    "model capabilities",
    "AI agents",
    "Mozaik",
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

export default function LlmGatewayPage() {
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
        <PatternLabels pattern="llm-gateway" />
        <p className="mt-6 text-[13px] text-muted italic">
          {DESCRIPTION}
        </p>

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
            Provide a uniform interface for invoking language models from
            different providers, while isolating provider-specific protocols
            and preserving explicit differences in model capabilities.
          </p>

          <SectionHeading id="applicability">Applicability</SectionHeading>
          <p className="mt-4">Use this pattern when:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              An agent runtime must support several LLM providers without
              embedding their SDKs and message formats in agent logic.
            </li>
            <li>Model selection must vary between inference requests.</li>
            <li>
              Context, tool definitions, and inference results require a common
              representation.
            </li>
            <li>
              Unsupported combinations of model capabilities and request
              options must be rejected before invocation.
            </li>
          </ul>
          <p className="mt-4">
            The central design force is the tension between a stable
            application interface and heterogeneous provider semantics. The
            abstraction should unify common operations without implying that
            all models are behaviorally interchangeable.
          </p>

          <SectionHeading id="structure">Structure</SectionHeading>
          <p className="mt-4">
            The following diagram shows the principal roles using Mozaik&apos;s
            implementation names. Provider SDKs and concrete mapper classes are
            omitted.
          </p>
          <figure className="my-8">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={1851}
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
                    Client
                  </th>
                  <td className="py-3">
                    Submits an inference request through the common interface.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Gateway
                    <span className="mt-1 block font-mono text-[12px] text-muted">
                      DefaultInferenceRunner
                    </span>
                  </th>
                  <td className="py-3">
                    Resolves the requested model, validates the request, and
                    delegates inference to its endpoint.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Model Descriptor
                    <span className="mt-1 block font-mono text-[12px] text-muted">
                      GenerativeModel
                    </span>
                  </th>
                  <td className="py-3">
                    Associates a model&apos;s capability specification with an
                    endpoint implementation.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Request Validator
                    <span className="mt-1 block font-mono text-[12px] text-muted">
                      InferenceRequestValidator
                    </span>
                  </th>
                  <td className="py-3">
                    Checks request options against the selected model&apos;s
                    declared capabilities.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Provider Adapter
                    <span className="mt-1 block font-mono text-[12px] text-muted">
                      InferenceEndpoint
                    </span>
                  </th>
                  <td className="py-3">
                    Encapsulates provider SDK invocation behind common
                    inference operations.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Mapper
                    <span className="mt-1 block font-mono text-[12px] text-muted">
                      InferenceEndpointMapper
                    </span>
                  </th>
                  <td className="py-3">
                    Translates common requests into provider formats and
                    provider responses into common results.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4">
            <code className="font-mono text-[13px] text-ink">
              InferenceRequest
            </code>{" "}
            and{" "}
            <code className="font-mono text-[13px] text-ink">
              InferenceResult
            </code>{" "}
            form the shared data contract between clients and the gateway.
          </p>

          <SectionHeading id="implementation">Implementation</SectionHeading>
          <p className="mt-4">
            Mozaik implements the gateway as{" "}
            <code className="font-mono text-[13px] text-ink">
              DefaultInferenceRunner
            </code>
            . Its <code className="font-mono text-[13px] text-ink">run</code>{" "}
            operation selects a{" "}
            <code className="font-mono text-[13px] text-ink">
              GenerativeModel
            </code>{" "}
            by the request&apos;s model name, validates the request against its
            specification, and invokes the associated endpoint.
          </p>
          <p className="mt-4">
            The essential collaboration is shown below. This is a condensed
            excerpt; constructor dependencies and streaming are omitted.
          </p>
          <CodeBlock>
            {`async run(input: InferenceRequest): Promise<InferenceResult> {
  const model = this.supportedModels.find(
    candidate => candidate.specification.name === input.model,
  );

  if (!model) {
    throw new Error(\`Unsupported model: \${input.model}\`);
  }

  this.requestValidator.validate(input, model.specification);
  return model.endpoint.infer(input);
}`}
          </CodeBlock>
          <p className="mt-4">
            Endpoints such as{" "}
            <code className="font-mono text-[13px] text-ink">
              OpenAIResponses
            </code>{" "}
            and{" "}
            <code className="font-mono text-[13px] text-ink">
              AnthropicMessages
            </code>{" "}
            delegate translation to a mapper, invoke the provider SDK, and map
            the completed response into{" "}
            <code className="font-mono text-[13px] text-ink">
              InferenceResult
            </code>
            . Adding a provider requires an endpoint, suitable mappings, and
            model descriptors; the gateway&apos;s dispatch algorithm remains
            unchanged.
          </p>
          <p className="mt-4">
            Validation covers declared support for features such as tool
            calling, structured output, reasoning effort, streaming, and
            context item types. Capability declarations must be maintained as
            models evolve.
          </p>
          <p className="mt-4">
            The same selection and validation process serves streaming. In the
            inspected OpenAI and Anthropic adapters, intermediate events retain
            provider-specific forms, followed by a common{" "}
            <code className="font-mono text-[13px] text-ink">
              inference.output
            </code>{" "}
            event. Thus, completed-result portability does not imply uniform
            streaming semantics.
          </p>
          <p className="mt-4">
            Automatic fallback, retries, and cost-based routing are separate
            policies; they are not supplied by this dispatch mechanism.
          </p>

          <SectionHeading id="consequences">Consequences</SectionHeading>
          <p className="mt-4">
            Every client shares one contract. That contract provides
            uniformity, and it is also what every client has to wait on when a
            provider changes.
          </p>
          <h3 className="mt-6 text-[15px] text-ink">Benefits</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Uniform interface.</span> Clients use
              the same requests and results for every provider, and agent logic
              does not depend on provider SDKs.
            </li>
            <li>
              <span className="text-ink">Ease of integration.</span> Clients
              integrate once, and changing models is mostly a change of model
              name. The complexity of provider protocols does not disappear;
              it moves into endpoints and mappers.
            </li>
          </ul>
          <h3 className="mt-6 text-[15px] text-ink">Liabilities</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Feature lag.</span> Clients cannot use
              a new provider capability until the gateway supports it. Some
              capabilities have no equivalent in other providers, so the
              gateway must either omit them or add provider-specific options
              to the common contract.
            </li>
            <li>
              <span className="text-ink">Maintenance bottleneck.</span> Every
              provider change passes through the gateway&apos;s contract,
              mappers, or capability specifications. The pace of that
              maintenance limits all clients.
            </li>
            <li>
              <span className="text-ink">Incomplete substitutability.</span> A
              uniform interface does not make models interchangeable. The same
              request can produce different behavior and output quality on
              different models.
            </li>
          </ul>

          <SectionHeading id="related-patterns">Related patterns</SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Adapter.</span> Each endpoint adapts a
              provider API to the common inference contract; mappers isolate
              data translation.
            </li>
            <li>
              <span className="text-ink">Facade.</span> The gateway presents a
              single entry point to model lookup, validation, and provider
              invocation.
            </li>
            <li>
              <span className="text-ink">Strategy.</span> Endpoint
              implementations provide interchangeable inference mechanisms
              selected through model descriptors.
            </li>
            <li>
              <span className="text-ink">Bridge.</span> Separating model
              descriptors from endpoints allows multiple models to share a
              protocol implementation; this is a related separation of concerns
              rather than a strict GoF Bridge structure.
            </li>
            <li>
              <span className="text-ink">Decorator.</span> Logging, metering,
              retries, or caching may wrap the inference interface without
              changing provider adapters.
            </li>
          </ul>

          <SectionHeading id="alternative">Alternative</SectionHeading>
          <p className="mt-4">
            <Link href="/design-patterns/request-builder" className={textLink}>
              Request Builder
            </Link>{" "}
            addresses feature lag by making each model feature a separate object
            that is added to a request. A new feature does not change a shared
            contract, but clients depend on the provider whose capabilities they
            use.
          </p>
          <p className="mt-4">
            Prefer LLM Gateway when a uniform interface matters most. Prefer
            Request Builder when early access to model features does.
          </p>

          <SectionHeading id="sources">Sources</SectionHeading>
          <p className="mt-4">
            Implementation reference: Mozaik{" "}
            <a
              href="https://github.com/jigjoy-ai/mozaik-network/tree/v4.1.0"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              v4.1.0
            </a>
          </p>
        </div>

        <RelatedLinks pattern="llm-gateway" />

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
