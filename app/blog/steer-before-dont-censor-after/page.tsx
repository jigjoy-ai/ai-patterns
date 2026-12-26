import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PostAuthor } from "@/components/post-author";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { posts } from "@/data/posts";
import { site } from "@/lib/site";
import { FavoriteQuote } from "@/components/favorite-quote";
import { CodeBlock } from "@/components/code-block";

const post = posts.find((item) => item.slug === "steer-before-dont-censor-after")!;
const TITLE = post.title;
const DESCRIPTION = post.description;
const canonical = post.href;
const imageUrl = post.image;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";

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

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: post.author.name, url: post.author.url }],
  creator: post.author.name,
  alternates: {
    canonical,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: canonical,
    siteName: site.name,
    locale: "en_US",
    type: "article",
    publishedTime: post.publishedAt,
    authors: [post.author.name],
    images: [
      {
        url: imageUrl,
        width: 1200,
        height: 630,
        alt: post.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: post.author.twitter,
    images: [
      {
        url: imageUrl,
        alt: post.imageAlt,
      },
    ],
  },
};

export default function SteerBeforeDontCensorAfter() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: TITLE,
          description: DESCRIPTION,
          image: `${site.url}${imageUrl}`,
          datePublished: post.publishedAt,
          dateModified: post.publishedAt,
          author: {
            "@type": "Person",
            name: post.author.name,
            url: post.author.url,
          },
          publisher: {
            "@type": "Organization",
            name: site.name,
            url: site.url,
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${site.url}${canonical}`,
          },
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: TITLE, href: canonical },
          ]}
        />
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <p className="mt-6 text-[13px] text-muted italic">{DESCRIPTION}</p>

        <div className="mt-10 text-[15px] leading-relaxed text-ink/80">
          <p className="mt-0">
            We run a sales agent in production. It answers WhatsApp messages for a company that imports used cars from Switzerland: it searches their listings, checks whether a car is still for sale, prices the transport and hands serious buyers to the team as an inquiry. Hundreds of real conversations a month, on a small, cheap model.
          </p>
          <p className="mt-4">
            It works. It also makes the mistakes you would expect: it repeats itself, misreads a budget, asks one question too many before sending the inquiry. So I did what everyone does next and started adding layers that check the agent. A reviewer. Rules. Then the rules as behaviors in our own harness&apos;s <Link href="/design-patterns/dna" className={textLink}>Mozaik DNA</Link>.
          </p>
          <p className="mt-4">
            Four of those layers made the agent worse. The fifth made it better, and the difference between them turned out to be one idea: <span className="text-ink">steer before the model writes, don&apos;t censor after</span>.
          </p>
          <SectionHeading id="what-i-tested">What I tested</SectionHeading>
          <p className="mt-4">
            I exported 680 real conversations, anonymized on the server before they ever left it, and picked 153 customer turns. For every turn, each version of the agent gets the same history and writes the next reply. Search, availability and transport prices hit the real catalog. Inquiries and handoffs are recorded, never sent.
          </p>
          <p className="mt-4">
            A judge model sees the conversation and all the candidate replies under shuffled letters, scores each from 1 to 5 and picks the best. In the later rounds every version ran 3 times per turn, side by side at the same moment, because the same agent run twice moves by about 0.15 on its own, and the live catalog changes between runs.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/steer-before-dont-censor-after/setup.png"
              alt="Replay real chats, judge blind: 680 real WhatsApp chats, 153 customer turns with the same history, 3 runs per version at the same moment, scored 1 to 5 by an LLM judge with shuffled labels."
              width={2400}
              height={1350}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <SectionHeading id="what-made-it-worse">What made it worse</SectionHeading>
          <figure className="my-8">
            <Image
              src="/blog/steer-before-dont-censor-after/results.png"
              alt="Bar chart of the change in judge score where each layer acted, versus the same agent without it: LLM reviewer −16%, rule gate −19%, DNA with 15 regex behaviors −25%, same DNA tightened −19%, conversation phases +7%."
              width={2400}
              height={1350}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            <span className="text-ink">An LLM reviewer.</span> Before a reply went out, a second call to the same model checked it and could send it back. It sent back 71% of replies. It saw only the conversation and cut tool results, so it called correct listings unsupported, and it didn&apos;t know the agent&apos;s rules, so it called the company&apos;s own cost estimate made up. Worse, its notes leaked into the next draft: the agent apologized for things the customer had never seen. Where it rewrote a reply, the score dropped from 3.87 to 3.24.
          </p>
          <p className="mt-4">
            <span className="text-ink">A rule gate.</span> Same place, but the decision was code, not a model: an inquiry, a handoff or a reply stops at a breakpoint, a few rules decide whether it goes. Neutral on average, because it rarely fired. Where it did, 3.92 became 3.17.
          </p>
          <p className="mt-4">
            <span className="text-ink">Mozaik DNA with regex behaviors.</span> Then I built it properly on our processor: every step the model proposes is an instruction on the loop, and before it runs, the DNA is checked against it: 15 behaviors. Each one&apos;s activator was a regex over the customer&apos;s words or the draft reply, and could reject the step, rewrite a tool&apos;s input or edit the text. It did exactly what I asked. Replies that broke a rule fell from 11.5% to 2.0%. And where a behavior fired, the score fell from 3.87 to 2.92.
          </p>
          <p className="mt-4">
            <span className="text-ink">The same DNA, tightened.</span> Narrower patterns, two behaviors removed. The DNA now fired on only 25 of 459 replies, and those were still worse: 3.64 to 2.96.
          </p>
          <SectionHeading id="why">Why rules on text break things</SectionHeading>
          <p className="mt-4">
            Here is the behavior that hurt most, as I wrote it:
          </p>
          <CodeBlock>
            {`const YES = /^\\s*(da|može|moze|važi|ok|naravno|hoću|...)\\b/i

// the customer said yes, and no inquiry was sent this turn
@Activator({ name: "said-yes-no-inquiry" })
class SaidYesNoInquiry extends ActivatorContract<Step> {
  isSatisfiedBy(step: Step) {
    return YES.test(step.lastCustomer) && !step.inquirySent
  }
}

// in the DNA: reject the reply and ask for the inquiry instead
{ behavior: "reject-reply", activator: "said-yes-no-inquiry", translator: "ask-for-inquiry", dominance: 50 }`}
          </CodeBlock>
          <p className="mt-4">
            &quot;Može&quot; means yes. It also starts &quot;Može još neki?&quot;, can I see another one, and &quot;Može li se smanjiti cena?&quot;, can the price come down. The activator read both as consent, the behavior rejected the agent&apos;s answer and pushed it to collect inquiry details instead. Where it fired, the score fell from 4.17 to 1.67.
          </p>
          <p className="mt-4">
            The rest failed the same way. A rule that removed a repeated greeting cut at the first period, and the period in &quot;1.600 CHF&quot; counted, so the customer was told 600. A rule that caught the false claim &quot;I forwarded it&quot; also caught &quot;I&apos;m not forwarding it&quot;. And every rejected draft came back shorter: the second try lost links, warnings and the answer to the question.
          </p>
          <p className="mt-4">
            None of that is a problem with DNA. <span className="text-ink">Words are a bad proxy for intent</span>, and a check that runs after the model can only veto or patch what is already written. I used DNA as a censor. It was built to choose behavior.
          </p>
          <SectionHeading id="what-worked">What worked: phases from facts</SectionHeading>
          <p className="mt-4">
            So I turned it around. Same library, but the behaviors now run <span className="text-ink">before</span> the model call, read <span className="text-ink">facts</span> instead of words, and all they do is add one line to the prompt. Nothing is rejected, nothing is rewritten. The model still decides.
          </p>
          <p className="mt-4">
            The facts come from things the agent already records: its own earlier tool calls (did a search show cars, was a car checked and still for sale, was a transport price given), the team&apos;s notes (an inquiry was sent, a handoff is waiting) and whether someone from the team wrote in the chat in the last minutes.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/steer-before-dont-censor-after/phases.png"
              alt="Diagram: four facts from tool calls and team notes (searched and showed cars, checked a car still for sale, gave a transport price, no inquiry sent yet) all feed a phase, closing; the strongest active behavior wins and adds one line to the prompt; the model still decides."
              width={2400}
              height={1350}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            Each fact is an activator, and a phase is a composition of them:
          </p>
          <CodeBlock>
            {`const CAR_CHECKED = fact("car-checked", (f) => f.checkedSinceSearch.length > 0)
const PRICE_GIVEN = fact("price-given", (f) => f.quotedSinceSearch)
const INQUIRY_SENT = fact("inquiry-sent", (f) => f.inquirySent)
const HANDOFF_PENDING = fact("handoff-pending", (f) => f.handoffPending)

activatorRegistry.register(
  "phase.closing",
  CAR_CHECKED.and(PRICE_GIVEN)
    .and(INQUIRY_SENT.not())
    .and(HANDOFF_PENDING.not()),
)

// one behavior per phase: when it is active (activator), what it says (translator)
const phase = (name: string, dominance: number) => ({
  activator: \`phase.\${name}\`,
  translator: \`say.\${name}\`,
  behavior: "phase",
  dominance,
})

const PHASES: DnaDefinition = {
  behaviors: [
    phase("team-present", 100),
    phase("after-inquiry", 90),
    phase("closing", 80),
    phase("nothing-found", 70),
    phase("choosing", 60),
  ],
}

// Before every reply: the strongest active behavior, or none.
const facts = conversationFacts(lookups, notes, teamPresent)
const current = await expressBehavior(PHASES, facts)
if (current) prompt += \`\\n- Where this conversation is: \${current.instruction}\``}
          </CodeBlock>
          <p className="mt-4">
            When no behavior is active, the prompt is exactly what it was. Across all 4,261 customer turns in the export, a phase fires on about a third of them.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-[14px]">
              <thead>
                <tr className="border-b border-line text-ink"><th className="py-2 pr-4 font-semibold">Phase</th><th className="py-2 pr-4 font-semibold">When</th><th className="py-2 pr-4 font-semibold">The line it adds, in short</th></tr>
              </thead>
              <tbody><tr className="border-b border-line/50"><td className="py-2 pr-4 align-top">After inquiry</td><td className="py-2 pr-4 align-top">an inquiry is with the team</td><td className="py-2 pr-4 align-top">Don&apos;t send another one for the same car or ask for the same details again.</td></tr><tr className="border-b border-line/50"><td className="py-2 pr-4 align-top">Closing</td><td className="py-2 pr-4 align-top">a car checked and priced, no inquiry yet</td><td className="py-2 pr-4 align-top">You checked it earlier, check again before talking about it. If they want to go on, offer the inquiry in one question.</td></tr><tr className="border-b border-line/50"><td className="py-2 pr-4 align-top">Nothing found</td><td className="py-2 pr-4 align-top">the last search found nothing</td><td className="py-2 pr-4 align-top">Suggest one concrete change instead of asking them to describe the car again.</td></tr><tr className="border-b border-line/50"><td className="py-2 pr-4 align-top">Choosing</td><td className="py-2 pr-4 align-top">cars were shown</td><td className="py-2 pr-4 align-top">When they react to one, stay with it: check it and price it, don&apos;t search again.</td></tr></tbody>
            </table>
          </div>
          <SectionHeading id="results">Results</SectionHeading>
          <figure className="my-8">
            <Image
              src="/blog/steer-before-dont-censor-after/phases-result.png"
              alt="Results per phase versus the same agent without phases: choosing between cars +4%, after an inquiry was sent +12%, closing +7%; bad answers in closing went from 7 to 2; judge score where a phase fired 3.81 to 4.07."
              width={2400}
              height={1350}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            Against the same agent without phases, on the same turns at the same moment: choosing between cars went from 3.83 to 4.00, after an inquiry from 3.61 to 4.06, closing from 3.90 to 4.16, with bad answers (a 1 or a 2) in closing down from 7 to 2. On every turn where a phase fired, <span className="text-ink">3.81 to 4.07, about 7% better</span>.
          </p>
          <p className="mt-4">
            One gotcha cost me a run. My first closing line said the customer &quot;already has a car checked as still for sale&quot;. The model believed it, stopped checking availability (16 checks instead of 33), and missed cars that had sold since. Closing was the worst phase. I rewrote the line as history, &quot;you checked it earlier, check again before you talk about it&quot;, and it became the best. <span className="text-ink">Facts go stale. Write them in the past tense.</span>
          </p>
          <SectionHeading id="what-i-took-from-it">What I took from it</SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>Don&apos;t let a second call to the same model grade the first. It knows less than the agent does.</li>
            <li>Don&apos;t veto on regex. A pattern over words will match the sentence that means the opposite.</li>
            <li>Derive state from facts the agent already has: tool calls, notes, who wrote last.</li>
            <li>Steer with one line before the call, and leave the decision to the model.</li>
            <li>Replay real conversations, three or more runs per turn, versions side by side. Without that, every one of these results would have been noise.</li>
          </ul>
          <p className="mt-4 text-[13px] italic text-muted">
            The fine print: the judge is a model, not a person. Phases fire on about one turn in three, so across all replies the gain is closer to 2%. Per phase, only &quot;after inquiry&quot; is statistically solid so far, on 11 turns, and closing was measured again after I fixed its line, on the same turns. Next it runs in shadow mode on live traffic, logging the phase without changing the prompt, and then it gets switched on.
          </p>
          <SectionHeading id="next">Next: Gearbox for the team</SectionHeading>
          <p className="mt-4">
            The same harness also changes how the agent behaves when a person from the team joins the chat. Today the agent waits for them to go quiet. With <Link href="/design-patterns/gearbox" className={textLink}>Gearbox</Link>, it shifts gear instead: it still writes its reply right away, but holds it as a draft the team can send, edit or drop, and it goes out on its own once the team has been quiet. That one is built and tested. The live run is next.
          </p>
          <p className="mt-4">
            Mozaik DNA is open source: <a href="https://github.com/jigjoy-ai/mozaik-dna" target="_blank" rel="noopener noreferrer" className={textLink}>github.com/jigjoy-ai/mozaik-dna</a>.
          </p>
        </div>

        <PostAuthor author={post.author} />

        <p className="mt-8 border-t border-line pt-8">
          <Link href="/" className={`text-[15px] ${textLink}`}>
            Back to homepage
          </Link>
        </p>

        <FavoriteQuote />
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
