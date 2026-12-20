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

const post = posts.find(
  (item) => item.slug === "the-legacy-of-a-pattern-language",
)!;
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

const KEYWORDS = [
  "history of software architecture",
  "software architecture history",
  "history of design patterns",
  "software design patterns",
  "pattern language",
  "A Pattern Language",
  "Christopher Alexander",
  "Christopher Alexander software",
  "The Timeless Way of Building",
  "The Nature of Order",
  "Kent Beck",
  "Ward Cunningham",
  "Using Pattern Languages for Object-Oriented Programs",
  "Hillside Group",
  "PLoP",
  "Gang of Four",
  "Design Patterns: Elements of Reusable Object-Oriented Software",
  "Pattern-Oriented Software Architecture",
  "POSA",
  "Mary Shaw and David Garlan",
  "Martin Fowler",
  "Patterns of Enterprise Application Architecture",
  "Eric Evans",
  "Domain-Driven Design",
  "Ubiquitous Language",
  "Enterprise Integration Patterns",
  "Gregor Hohpe",
  "Bobby Woolf",
  "event-driven architecture",
  "Chris Richardson",
  "Microservices Patterns",
  "microservice architecture pattern language",
  "Rebecca Wirfs-Brock",
  "Responsibility-Driven Design",
  "The Value of Pattern Collections",
  "Paul Geroski",
  "The Evolution of New Markets",
  "AI agent design patterns",
  "agentic systems",
  "a pattern language for ai agents",
  "agent harness",
];

const BOOKS: [string, string, number][] = [
  [
    "A Pattern Language: Towns, Buildings, Construction",
    "Christopher Alexander",
    1977,
  ],
  ["The Timeless Way of Building", "Christopher Alexander", 1979],
  ["Designing Object-Oriented Software", "Rebecca Wirfs-Brock", 1990],
  [
    "Design Patterns: Elements of Reusable Object-Oriented Software",
    "Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides",
    1994,
  ],
  [
    "Pattern-Oriented Software Architecture: A System of Patterns",
    "Frank Buschmann",
    1996,
  ],
  [
    "Software Architecture: Perspectives on an Emerging Discipline",
    "Mary Shaw, David Garlan",
    1996,
  ],
  ["The Nature of Order", "Christopher Alexander", 2002],
  [
    "Pattern-Oriented Software Architecture, Volume 2: Patterns for Concurrent and Networked Objects",
    "Douglas C. Schmidt, Michael Stal, Hans Rohnert, Frank Buschmann",
    2000,
  ],
  ["Patterns of Enterprise Application Architecture", "Martin Fowler", 2002],
  [
    "Object Design: Roles, Responsibilities, and Collaborations",
    "Rebecca Wirfs-Brock, Alan McKean",
    2002,
  ],
  [
    "Domain-Driven Design: Tackling Complexity in the Heart of Software",
    "Eric Evans",
    2003,
  ],
  ["Enterprise Integration Patterns", "Gregor Hohpe, Bobby Woolf", 2003],
  ["The Evolution of New Markets", "Paul Geroski", 2003],
  [
    "Pattern-Oriented Software Architecture, Volume 3: Patterns for Resource Management",
    "Michael Kircher, Prashant Jain",
    2004,
  ],
  [
    "Pattern-Oriented Software Architecture, Volume 4: A Pattern Language for Distributed Computing",
    "Frank Buschmann, Kevlin Henney, Douglas C. Schmidt",
    2007,
  ],
  [
    "Pattern-Oriented Software Architecture, Volume 5: On Patterns and Pattern Languages",
    "Frank Buschmann, Kevlin Henney, Douglas C. Schmidt",
    2007,
  ],
  ["Microservices Patterns", "Chris Richardson", 2018],
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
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

export default function TheBriefHistoryOfSoftwareArchitecture() {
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
          keywords: KEYWORDS.join(", "),
          about: [
            { "@type": "Thing", name: "Software architecture" },
            { "@type": "Thing", name: "Design patterns" },
            { "@type": "Thing", name: "Pattern language" },
            { "@type": "Person", name: "Christopher Alexander" },
          ],
          mentions: BOOKS.map(([name, author, year]) => ({
            "@type": "Book",
            name,
            author: author
              .split(", ")
              .map((person) => ({ "@type": "Person", name: person })),
            datePublished: String(year),
          })),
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
            Have you ever wondered where the connection between software
            engineering and architecture comes from? Why do we call ourselves
            software architects, talk about design patterns, and describe
            software systems using concepts borrowed from architecture?
          </p>
          <p className="mt-4">
            Interestingly, some of the most influential ideas in modern software
            design came from a man who was not a software engineer. He was an
            architect interested in how people build houses, neighborhoods and
            cities.
          </p>
          <p className="mt-4">His name was Christopher Alexander.</p>
          <SectionHeading id="1977-christopher-alexander-and-a-pattern-language">
            1977 — Christopher Alexander and A Pattern Language
          </SectionHeading>
          <figure className="my-8">
            <div className="grid grid-cols-3 items-center gap-4">
              <Image
                src="/blog/the-legacy-of-a-pattern-language/a-pattern-language.jpg"
                alt="A Pattern Language, 1977"
                width={258}
                height={385}
                className="h-auto w-full rounded-lg"
              />
              <Image
                src="/blog/the-legacy-of-a-pattern-language/the-timeless-way-of-building.jpg"
                alt="The Timeless Way of Building"
                width={257}
                height={388}
                className="h-auto w-full rounded-lg"
              />
              <Image
                src="/blog/the-legacy-of-a-pattern-language/christopher-alexander.jpg"
                alt="Christopher Alexander"
                width={1600}
                height={1062}
                className="aspect-[2/3] h-auto w-full rounded-lg object-cover object-[38%_center]"
              />
            </div>
          </figure>
          <p className="mt-4">
            In 1977, Christopher Alexander, together with his colleagues,
            published{" "}
            <em>A Pattern Language: Towns, Buildings, Construction</em>.
          </p>
          <p className="mt-4">
            The book contains 253 patterns describing recurring problems in
            architecture and possible solutions to those problems. They range
            from the organization of entire cities to the positioning of windows
            in a room.
          </p>
          <p className="mt-4">
            But Alexander&apos;s philosophy was much deeper than documenting
            reusable solutions. He was interested in how individual elements
            come together to create a coherent whole.
          </p>
          <p className="mt-4">
            A house can have beautifully designed rooms, but that doesn&apos;t
            necessarily make it a beautiful house. The relationships between
            those rooms, their purpose and the way people move between them are
            equally important.
          </p>
          <p className="mt-4">
            This is where the distinction between a pattern and a pattern
            language comes from.
          </p>
          <p className="mt-4">
            A pattern describes a solution to a recurring problem in a
            particular context. A pattern language describes a collection of
            interconnected patterns that can guide us through the process of
            creation.
          </p>
          <p className="mt-4">
            One of my favorite examples is the{" "}
            <strong className="text-ink">Alcove</strong> pattern.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/alcove.png"
              alt="Floor plan of a living room with a fireplace, sofa and armchairs, and a small alcove attached through an arch, holding a table with chairs beneath a window."
              width={1680}
              height={960}
              className="h-auto w-full rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              Alcoves — a small space to withdraw to, while still being part of
              the room.
            </figcaption>
          </figure>
          <blockquote className="mt-4 border-l border-line pl-5 italic text-ink">
            &ldquo;An alcove is a small, partly enclosed space attached to a
            larger room. It gives people a place to withdraw, focus or talk
            quietly, while still being part of the overall space.&rdquo;
          </blockquote>
          <p className="mt-4">
            Neither the room nor the alcove would work as well alone. The
            pattern lives in the relationship between them.
          </p>
          <p className="mt-4">
            Alexander was also advocating for human-centered design. He believed
            that the people who live in a building must participate in designing
            it, because they know best how they will use it.
          </p>
          <p className="mt-4">
            Alexander further explained his philosophy in{" "}
            <em>The Timeless Way of Building</em>, published in 1979.
          </p>
          <p className="mt-4">
            He spent much of the following decades developing these ideas even
            further. He realized that patterns alone were not enough to explain
            how coherent, living structures emerge.
          </p>
          <figure className="my-8">
            <div className="grid grid-cols-2 items-center gap-4">
              <Image
                src="/blog/the-legacy-of-a-pattern-language/the-nature-of-order.jpg"
                alt="The Nature of Order, four-volume set"
                width={1600}
                height={1443}
                className="h-auto w-full rounded-lg"
              />
              <Image
                src="/blog/the-legacy-of-a-pattern-language/fifteen-properties.jpg"
                alt="Fifteen properties of living structure described in The Nature of Order"
                width={1105}
                height={672}
                className="h-auto w-full rounded-lg"
              />
            </div>
          </figure>
          <p className="mt-4">
            Between 2002 and 2005, he published his four-volume work,{" "}
            <em>The Nature of Order</em>, exploring the concepts of wholeness,
            beauty, relationships and the process through which complex
            structures evolve.
          </p>
          <p className="mt-4">
            For Alexander, good architecture was not simply a collection of
            well-designed parts. It was also about the process through which
            those parts came together and formed a whole.
          </p>
          <p className="mt-4">
            It didn&apos;t take long for software engineers to recognize the
            value of his ideas.
          </p>
          <SectionHeading id="1987-kent-beck-and-ward-cunningham">
            1987 — Kent Beck and Ward Cunningham
          </SectionHeading>
          <div className="my-8 grid grid-cols-2 gap-4">
            <figure>
              <Image
                src="/blog/the-legacy-of-a-pattern-language/kent-beck.jpg"
                alt="Kent Beck"
                width={606}
                height={633}
                className="aspect-square h-auto w-full rounded-lg object-cover object-top"
              />
              <figcaption className="mt-3 text-center text-[13px] italic text-muted">
                Kent Beck
              </figcaption>
            </figure>
            <figure>
              <Image
                src="/blog/the-legacy-of-a-pattern-language/ward-cunningham.jpg"
                alt="Ward Cunningham"
                width={1600}
                height={1713}
                className="aspect-square h-auto w-full rounded-lg object-cover object-top"
              />
              <figcaption className="mt-3 text-center text-[13px] italic text-muted">
                Ward Cunningham
              </figcaption>
            </figure>
          </div>
          <p className="mt-4">
            Kent Beck and Ward Cunningham were the pioneers who made the
            connection between Christopher Alexander&apos;s pattern language and
            software engineering in 1987, seven years before the famous Gang of
            Four book.
          </p>
          <p className="mt-4">
            They published a paper called{" "}
            <a
              href="https://c2.com/doc/oopsla87.html"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Using Pattern Languages for Object-Oriented Programs
            </a>
            , in which they applied Alexander&apos;s ideas to designing user
            interfaces in Smalltalk.
          </p>
          <p className="mt-4">They documented five interconnected patterns:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>Window Per Task</li>
            <li>Few Panes Per Window</li>
            <li>Standard Panes</li>
            <li>Short Menus</li>
            <li>Nouns and Verbs</li>
          </ul>
          <p className="mt-4">
            What is interesting is that these patterns were organized in a
            particular order, where the application of one pattern influenced
            the decisions made in the following patterns.
          </p>
          <p className="mt-4">
            They were already experimenting with a pattern language rather than
            just a collection of isolated design patterns.
          </p>
          <p className="mt-4">
            Their ambition was to make software design more accessible to the
            people who understood the problems that software was supposed to
            solve. This was very close to Alexander&apos;s idea that people
            should participate in designing the buildings in which they live.
          </p>
          <p className="mt-4">
            The influence goes much deeper than object-oriented design patterns.
          </p>
          <SectionHeading id="1993-the-hillside-group">
            1993 — The Hillside Group
          </SectionHeading>
          <p className="mt-4">
            In 1993, Kent Beck and Grady Booch initiated a gathering of software
            engineers that led to the creation of the Hillside Group.
          </p>
          <p className="mt-4">
            The idea was to establish a community of software engineers
            interested in discovering, documenting and sharing software design
            patterns.
          </p>
          <p className="mt-4">
            This initiative led to the creation of the Pattern Languages of
            Programs (PLoP) conferences, where engineers could present their
            patterns, discuss them with others and improve them based on
            feedback from the community.
          </p>
          <p className="mt-4">
            Another interesting paper from that period is Doug Lea&apos;s{" "}
            <a
              href="https://www.patternlanguage.com/bios/douglea.htm"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Christopher Alexander: An Introduction for Object-Oriented
              Designers
            </a>
            , published in 1993.
          </p>
          <SectionHeading id="1994-gang-of-four">
            1994 — Gang of Four
          </SectionHeading>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/design-patterns.jpg"
              alt="Design Patterns: Elements of Reusable Object-Oriented Software"
              width={612}
              height={612}
              className="mx-auto h-auto w-full max-w-sm rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              <span className="font-semibold not-italic text-ink">
                Design Patterns: Elements of Reusable Object-Oriented Software
              </span>
              <br />
              Erich Gamma, Richard Helm, Ralph Johnson and John Vlissides
              <br />
              1994
            </figcaption>
          </figure>
          <p className="mt-4">
            Probably the most influential book on object-oriented software
            design was published in 1994.
          </p>
          <p className="mt-4">
            Erich Gamma, Richard Helm, Ralph Johnson and John Vlissides, known
            as the Gang of Four, documented 23 design patterns and organized
            them into three categories: creational, structural and behavioral
            patterns.
          </p>
          <p className="mt-4">
            The contribution of this book was not necessarily the invention of
            these solutions. Many experienced software engineers were already
            using them.
          </p>
          <p className="mt-4">
            The contribution was in recognizing recurring solutions, giving them
            names and establishing a shared language among software engineers.
          </p>
          <p className="mt-4">
            Today, when I mention Strategy, Composite, Observer or Memento, I
            don&apos;t need to explain the entire implementation to another
            experienced engineer. We already share the same vocabulary.
          </p>
          <p className="mt-4">That is the power of design patterns.</p>
          <SectionHeading id="1996-from-design-patterns-to-software-architecture">
            1996 — From design patterns to software architecture
          </SectionHeading>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/posa.jpg"
              alt="Pattern-Oriented Software Architecture: A System of Patterns"
              width={550}
              height={711}
              className="mx-auto h-auto w-full max-w-sm rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              <span className="font-semibold not-italic text-ink">
                Pattern-Oriented Software Architecture: A System of Patterns
              </span>
              <br />
              Frank Buschmann, Regine Meunier, Hans Rohnert, Peter Sommerlad and
              Michael Stal
              <br />
              1996
            </figcaption>
          </figure>
          <p className="mt-4">
            Two years later, Frank Buschmann and his colleagues published the
            first volume of <em>Pattern-Oriented Software Architecture</em>,
            also known as POSA.
          </p>
          <p className="mt-4">
            While the Gang of Four focused primarily on relationships between
            objects, POSA extended pattern thinking to different levels of
            software design.
          </p>
          <p className="mt-4">
            The authors documented architectural patterns such as Layers, Pipes
            and Filters, Blackboard, Microkernel and Model-View-Controller.
          </p>
          <p className="mt-4">
            They also explored how patterns can be combined to design larger
            software systems, bringing the software community closer to
            Alexander&apos;s original philosophy.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/software-architecture-shaw-garlan.jpg"
              alt="Software Architecture: Perspectives on an Emerging Discipline"
              width={770}
              height={1000}
              className="mx-auto h-auto w-full max-w-sm rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              <span className="font-semibold not-italic text-ink">
                Software Architecture: Perspectives on an Emerging Discipline
              </span>
              <br />
              Mary Shaw and David Garlan
              <br />
              1996
            </figcaption>
          </figure>
          <p className="mt-4">
            In the same year, Mary Shaw and David Garlan published another
            important book, exploring architectural styles, the organization of
            software systems and the relationships between their components.
          </p>
          <p className="mt-4">
            Software architecture was becoming established as a discipline in
            its own right.
          </p>
          <h3
            id="christopher-alexander-addresses-software-engineers"
            className="mt-8 text-[15px] text-ink"
          >
            Christopher Alexander addresses software engineers
          </h3>
          <p className="mt-4">
            Interestingly, in 1996, Christopher Alexander himself was invited to
            give a keynote at the OOPSLA conference.
          </p>
          <p className="mt-4">
            In his talk,{" "}
            <a
              href="https://www.patternlanguage.com/archive/ieee.html"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              The Origins of Pattern Theory, the Future of the Theory, and the
              Generation of a Living World
            </a>
            , he explained to software engineers how his thinking had evolved
            since the publication of <em>A Pattern Language</em>.
          </p>
          <p className="mt-4">
            He was no longer concerned only with identifying patterns. He wanted
            to understand the process that allows good structures to emerge.
          </p>
          <p className="mt-4">
            I find this particularly interesting because, while the software
            community was discovering the value of design patterns, Alexander
            was already thinking about their limitations.
          </p>
          <p className="mt-4">
            He wanted us to think about the whole system and the process of
            creating it.
          </p>
          <SectionHeading id="2002-martin-fowler-and-enterprise-applications">
            2002 — Martin Fowler and enterprise applications
          </SectionHeading>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/patterns-of-enterprise-application-architecture.jpg"
              alt="Patterns of Enterprise Application Architecture"
              width={800}
              height={800}
              className="mx-auto h-auto w-full max-w-sm rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              <span className="font-semibold not-italic text-ink">
                Patterns of Enterprise Application Architecture
              </span>
              <br />
              Martin Fowler
              <br />
              2002
            </figcaption>
          </figure>
          <p className="mt-4">
            As software systems became more complex, new patterns emerged around
            the development of enterprise applications.
          </p>
          <p className="mt-4">
            In 2002, Martin Fowler published{" "}
            <em>Patterns of Enterprise Application Architecture</em>,
            documenting solutions to problems related to business logic, data
            persistence, transactions and the organization of enterprise
            applications.
          </p>
          <p className="mt-4">
            Repository, Data Mapper, Unit of Work, Active Record and Service
            Layer are some of the patterns explained in this book.
          </p>
          <p className="mt-4">
            Many of them remain fundamental to the architecture of modern
            software applications, regardless of the programming languages and
            frameworks we use today.
          </p>
          <SectionHeading id="2003-eric-evans-and-domain-driven-design">
            2003 — Eric Evans and Domain-Driven Design
          </SectionHeading>
          <figure className="my-8">
            <div className="grid grid-cols-2 items-center gap-4">
              <Image
                src="/blog/the-legacy-of-a-pattern-language/domain-driven-design.jpg"
                alt="Domain-Driven Design: Tackling Complexity in the Heart of Software"
                width={296}
                height={391}
                className="h-auto w-full rounded-lg"
              />
              <Image
                src="/blog/the-legacy-of-a-pattern-language/eric-evans.jpg"
                alt="Eric Evans"
                width={400}
                height={534}
                className="h-auto w-full rounded-lg"
              />
            </div>
          </figure>
          <p className="mt-4">
            In my personal opinion, Eric Evans is one of the most important
            thinkers in the history of software design.
          </p>
          <p className="mt-4">
            In 2003, he published{" "}
            <em>
              Domain-Driven Design: Tackling Complexity in the Heart of Software
            </em>
            , introducing a different way of thinking about software
            development.
          </p>
          <p className="mt-4">
            What makes his work so important to me is his emphasis on thinking
            in concepts, understanding the domain, developing a shared language
            and creating a coherent model of the system.
          </p>
          <p className="mt-4">
            He recognized that much of the complexity we deal with as software
            engineers comes from the complexity of the domain itself.
          </p>
          <p className="mt-4">
            To deal with it, we need to understand the processes happening
            within the domain, discover important concepts, establish
            relationships between them and express that understanding through
            code.
          </p>
          <p className="mt-4">
            This is where the concept of Ubiquitous Language comes from.
          </p>
          <p className="mt-4">
            To protect that model, Evans presented Layered Architecture as a way
            to isolate the domain from the application and infrastructure
            layers. A lower layer should never address the layers above it.
            Later, the Onion Architecture made this idea explicit by placing the
            domain at the center, so that every dependency points inward.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/onion-architecture.png"
              alt="Onion architecture: the domain at the center, surrounded by the application layer and then the infrastructure layer. Dependencies point inward."
              width={1680}
              height={952}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            With this philosophy, we separate our understanding of the domain
            from everything else. The domain layer becomes a mirror of what our
            system is capable of.
          </p>
          <p className="mt-4">
            The most challenging part for developers is to respect this
            separation while keeping the domain model rich and the system whole
            and <strong className="text-ink">coherent</strong>. Coherence is
            what brings harmony to a system. It makes the layers feel like one
            system rather than code separated into folders on disk.
          </p>
          <p className="mt-4">
            A common anti-pattern is to separate the layers mechanically on the
            file system and end up with an anemic domain model: objects that
            only hold data, while all the behavior lives somewhere else. The
            folders follow the architecture, but the richness and coherence of
            the model are lost.
          </p>
          <p className="mt-4">
            <strong className="text-ink">
              The Gang of Four book is primarily a pattern catalog.
              Domain-Driven Design, however, is arguably closer to
              Alexander&apos;s original vision because its patterns work
              together to guide the development of an entire system.
            </strong>
          </p>
          <p className="mt-4">
            Evans also emphasized the importance of continuously deepening our
            understanding of the domain. As our understanding evolves, we might
            discover new concepts, change existing relationships or completely
            reconsider the boundaries of our system.
          </p>
          <p className="mt-4">
            I see an interesting parallel between Alexander&apos;s work on
            wholeness and Evans&apos;s work on domain modeling.
          </p>
          <p className="mt-4">
            Both recognized that understanding individual elements is not
            enough. We also need to understand their relationships and the role
            they play within a larger system.
          </p>
          <h3
            id="software-development-as-an-art"
            className="mt-8 text-[15px] text-ink"
          >
            Software development as an art
          </h3>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/composition-viii.jpg"
              alt="Composition VIII — Wassily Kandinsky, 1923"
              width={1600}
              height={1120}
              className="h-auto w-full rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              Composition VIII — Wassily Kandinsky, 1923.
            </figcaption>
          </figure>
          <p className="mt-4">
            Have you ever paid attention to the cover of the Domain-Driven
            Design book?
          </p>
          <p className="mt-4">
            It features <em>Composition VIII</em>, a painting by Wassily
            Kandinsky.
          </p>
          <p className="mt-4">
            I like to interpret this choice as a suggestion that software
            development is also a form of art.
          </p>
          <p className="mt-4">
            When we are modeling a domain, there are potentially thousands of
            ways to represent the same reality. We decide which concepts are
            important, which details to leave out and which relationships to
            emphasize.
          </p>
          <p className="mt-4">
            In a way, a software engineer is like a movie director.
          </p>
          <p className="mt-4">
            Two directors can make completely different movies about the same
            historical event. Each will decide which characters to introduce,
            whose perspective to follow and which story to tell.
          </p>
          <p className="mt-4">The same applies to domain modeling.</p>
          <p className="mt-4">
            Two experienced software engineers can model the same domain in
            completely different ways. Both models can be valid, but one might
            be more useful for solving a particular problem.
          </p>
          <p className="mt-4">
            This is why I believe that software architecture is a creative
            discipline. Learning programming languages and design patterns is
            important, but the ability to recognize important concepts, build
            abstractions and create a coherent whole requires a different kind
            of thinking.
          </p>
          <SectionHeading id="2003-gregor-hohpe-bobby-woolf-and-event-driven-systems">
            2003 — Gregor Hohpe, Bobby Woolf and event-driven systems
          </SectionHeading>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/enterprise-integration-patterns.jpg"
              alt="Enterprise Integration Patterns"
              width={1200}
              height={1200}
              className="mx-auto h-auto w-full max-w-sm rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              <span className="font-semibold not-italic text-ink">
                Enterprise Integration Patterns: Designing, Building, and
                Deploying Messaging Solutions
              </span>
              <br />
              Gregor Hohpe and Bobby Woolf
              <br />
              2003
            </figcaption>
          </figure>
          <p className="mt-4">
            In the same year, Gregor Hohpe and Bobby Woolf published{" "}
            <em>Enterprise Integration Patterns</em>, focusing on the problems
            of communication between different software applications.
          </p>
          <p className="mt-4">
            As businesses started relying on multiple independent applications,
            software engineers had to find ways to integrate them without
            introducing unnecessary dependencies between systems.
          </p>
          <p className="mt-4">
            The authors documented 65 patterns related to messaging, routing,
            transformation and asynchronous communication.
          </p>
          <p className="mt-4">Some of them are:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>Message Channel</li>
            <li>Publish-Subscribe Channel</li>
            <li>Content-Based Router</li>
            <li>Message Filter</li>
            <li>Splitter</li>
            <li>Aggregator</li>
            <li>Dead Letter Channel</li>
            <li>Idempotent Receiver</li>
          </ul>
          <p className="mt-4">
            These patterns became an important foundation for modern
            event-driven architectures.
          </p>
          <p className="mt-4">
            Instead of having every component directly depend on another
            component, systems can communicate through messages. A service can
            publish an event describing something that happened, while other
            services can independently decide how to react to it.
          </p>
          <p className="mt-4">
            The interesting thing about these patterns is that they are largely
            independent of the underlying technology.
          </p>
          <p className="mt-4">
            Whether we use Apache Kafka, RabbitMQ or AWS EventBridge, many of
            the architectural problems remain the same.
          </p>
          <p className="mt-4">
            Technologies change, but the patterns often remain relevant.
          </p>
          <p className="mt-4">
            Hohpe and Woolf continue to make their pattern collection available
            at{" "}
            <a
              href="https://www.enterpriseintegrationpatterns.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              enterpriseintegrationpatterns.com
            </a>
            .
          </p>
          <SectionHeading id="2005-alistair-cockburn-and-hexagonal-architecture">
            2005 — Alistair Cockburn and Hexagonal Architecture
          </SectionHeading>
          <p className="mt-4">
            In 2005, Alistair Cockburn described{" "}
            <a
              href="https://alistair.cockburn.us/hexagonal-architecture/"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Hexagonal Architecture
            </a>
            , also known as Ports and Adapters. The application talks to the
            outside world only through ports, and adapters translate between
            those ports and concrete technologies such as a user interface, a
            database or a test harness. This makes the system modular: we can
            test the application without its real infrastructure and move it to
            a new technology or architecture by replacing adapters, not the
            core.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/hexagonal-architecture.png"
              alt="Hexagonal architecture: the application at the center exposes ports. Adapters connect those ports to a web UI and tests on the driving side, and to a database and an LLM provider on the driven side."
              width={1680}
              height={1064}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            Hexagonal Architecture is especially powerful in combination with
            Evans&apos;s Layered Architecture. Ports and adapters keep
            technology at the edges, while layers keep the domain isolated
            inside the application.
          </p>
          <SectionHeading id="2007-a-pattern-language-for-distributed-computing">
            2007 — The POSA series and pattern languages
          </SectionHeading>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/posa-4.jpg"
              alt="Pattern-Oriented Software Architecture, Volume 4: A Pattern Language for Distributed Computing"
              width={1000}
              height={1253}
              className="mx-auto h-auto w-full max-w-sm rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              <span className="font-semibold not-italic text-ink">
                Pattern-Oriented Software Architecture, Volume 4: A Pattern
                Language for Distributed Computing
              </span>
              <br />
              Frank Buschmann, Kevlin Henney and Douglas C. Schmidt
              <br />
              2007
            </figcaption>
          </figure>
          <p className="mt-4">
            As distributed systems became more common, software engineers
            started encountering new problems related to concurrency,
            communication, resource management and coordination.
          </p>
          <p className="mt-4">
            The first POSA volume from 1996 grew into a series of five books.
            Each one added something important to how we think about patterns:
          </p>
          <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">
                Volume 1 — A System of Patterns (1996).
              </span>{" "}
              Organized patterns by level of abstraction: architectural
              patterns, design patterns and idioms.
            </li>
            <li>
              <span className="text-ink">
                Volume 2 — Patterns for Concurrent and Networked Objects (2000).
              </span>{" "}
              Captured patterns for event handling, concurrency and
              synchronization, such as Reactor, Proactor, Active Object and
              Leader/Followers.
            </li>
            <li>
              <span className="text-ink">
                Volume 3 — Patterns for Resource Management (2004).
              </span>{" "}
              Described how resources are acquired, managed and released, with
              patterns such as Lookup, Pooling, Caching, Leasing and Evictor.
            </li>
            <li>
              <span className="text-ink">
                Volume 4 — A Pattern Language for Distributed Computing (2007).
              </span>{" "}
              Connected patterns from many sources into one pattern language for
              designing distributed systems.
            </li>
            <li>
              <span className="text-ink">
                Volume 5 — On Patterns and Pattern Languages (2007).
              </span>{" "}
              Stepped back to examine what patterns are and how they relate to
              each other.
            </li>
          </ul>
          <p className="mt-4">
            The fourth volume brought back Alexander&apos;s term{" "}
            <em>pattern language</em>, and the fifth showed that patterns relate
            in more ways than collections and languages: some complement each
            other, and some compound into larger structures that act as a single
            pattern.
          </p>
          <SectionHeading id="2018-chris-richardson-and-microservices">
            2018 — Chris Richardson and microservices
          </SectionHeading>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/microservices-patterns.jpg"
              alt="Microservices Patterns"
              width={1200}
              height={1200}
              className="mx-auto h-auto w-full max-w-sm rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              <span className="font-semibold not-italic text-ink">
                Microservices Patterns
              </span>
              <br />
              Chris Richardson
              <br />
              2018
            </figcaption>
          </figure>
          <p className="mt-4">
            With the adoption of cloud computing and microservice architectures,
            a new set of architectural problems emerged.
          </p>
          <p className="mt-4">
            How do we decompose an application into independent services? How do
            we maintain consistency when data is distributed across multiple
            databases? How do services communicate, handle failures and
            coordinate business processes?
          </p>
          <p className="mt-4">
            Chris Richardson addressed many of these problems in his book{" "}
            <em>Microservices Patterns</em>, published in 2018.
          </p>
          <p className="mt-4">
            What I particularly appreciate about his work is how he connects
            ideas from previous generations of software architecture.
          </p>
          <p className="mt-4">
            He combines concepts from Domain-Driven Design, enterprise
            integration patterns, distributed computing and software resilience
            into a pattern language for microservice architectures.
          </p>
          <p className="mt-4">Some of the patterns he documents are:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>Decompose by Business Capability</li>
            <li>Decompose by Subdomain</li>
            <li>Database per Service</li>
            <li>Saga</li>
            <li>Transactional Outbox</li>
            <li>API Composition</li>
            <li>CQRS</li>
            <li>Event Sourcing</li>
            <li>Circuit Breaker</li>
            <li>API Gateway</li>
          </ul>
          <p className="mt-4">Many of these patterns complement each other.</p>
          <p className="mt-4">
            For example, choosing the Database per Service pattern introduces
            the problem of maintaining data consistency across multiple
            services. This might lead us to introduce a Saga.
          </p>
          <p className="mt-4">
            Publishing domain events reliably might lead us to introduce a
            Transactional Outbox. Since messages can be delivered more than
            once, we might also need an Idempotent Consumer.
          </p>
          <p className="mt-4">
            This is a good example of what distinguishes a pattern language from
            a pattern catalog.
          </p>
          <p className="mt-4">
            Applying one pattern creates a new context, sometimes introducing
            another problem that can be addressed by applying a different
            pattern.
          </p>
          <p className="mt-4">
            The Saga is, in my opinion, one of the most important patterns in
            microservice systems. Its idea is older than microservices. Hector
            Garcia-Molina and Kenneth Salem introduced it in their 1987 paper{" "}
            <em>Sagas</em>, as a way to split a long-lived transaction into a
            sequence of local transactions. If one step fails, compensating
            transactions undo the steps that already completed.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/saga.png"
              alt="A Saga for placing an order. Local transactions run in sequence across services: create order, reserve credit, schedule delivery, approve order. Scheduling delivery fails, so compensating transactions run in reverse: release credit, then reject order."
              width={1680}
              height={658}
              className="h-auto w-full rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              A Saga: when one local transaction fails, compensating
              transactions undo the completed steps.
            </figcaption>
          </figure>
          <p className="mt-4">
            Richardson continues to document and evolve his{" "}
            <a
              href="https://microservices.io/patterns/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Microservice Architecture Pattern Language
            </a>
            , making it a growing body of knowledge rather than a finished
            collection of solutions.
          </p>
          <SectionHeading id="2026-rebecca-wirfs-brock-and-the-value-of-pattern-collections">
            2026 — Rebecca Wirfs-Brock and the value of pattern collections
          </SectionHeading>
          <figure className="my-8">
            <div className="grid grid-cols-3 items-center gap-4">
              <Image
                src="/blog/the-legacy-of-a-pattern-language/rebecca-wirfs-brock.jpg"
                alt="Rebecca Wirfs-Brock"
                width={400}
                height={400}
                className="h-auto w-full rounded-lg"
              />
              <Image
                src="/blog/the-legacy-of-a-pattern-language/designing-object-oriented-software.jpg"
                alt="Designing Object-Oriented Software"
                width={858}
                height={1125}
                className="h-auto w-full rounded-lg"
              />
              <Image
                src="/blog/the-legacy-of-a-pattern-language/object-design.jpg"
                alt="Object Design: Roles, Responsibilities, and Collaborations"
                width={846}
                height={1060}
                className="h-auto w-full rounded-lg"
              />
            </div>
          </figure>
          <p className="mt-4">
            Another important thinker in the field is Rebecca Wirfs-Brock, the
            creator of Responsibility-Driven Design.
          </p>
          <p className="mt-4">
            As{" "}
            <a
              href="https://wirfs-brock.com/rebecca/"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              she puts it
            </a>
            , she started the x-Driven meme by accident. Many of the names we
            use today, such as Test-Driven Development, Domain-Driven Design and
            Behavior-Driven Development, follow the pattern she introduced.
          </p>
          <p className="mt-4">
            Her work focuses on the responsibilities of objects, their
            collaboration and the way we think about software design.
          </p>
          <p className="mt-4">
            She co-authored <em>Designing Object-Oriented Software</em> in 1990
            and{" "}
            <em>Object Design: Roles, Responsibilities, and Collaborations</em>,
            published in 2002.
          </p>
          <p className="mt-4">
            <strong className="text-ink">
              I find Responsibility-Driven Design a perfect companion to
              Domain-Driven Design.
            </strong>{" "}
            By constantly asking what each object, each part of the system and
            the system as a whole is responsible for, we keep the domain model
            rich and coherent. It is one of the most valuable tools I know for
            tackling complexity.
          </p>
          <p className="mt-4">
            Decades later, she is still actively contributing to the software
            pattern community.
          </p>
          <p className="mt-4">
            In 2026, together with Lise Hvatum, she presented a paper called{" "}
            <a
              href="https://wirfs-brock.com/rebecca/papers/valueofpatterncollections/"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              The Value of Pattern Collections
            </a>{" "}
            at EuroPLoP.
          </p>
          <p className="mt-4">
            The paper introduces an interesting perspective: what if we started
            treating pattern collections as products?
          </p>
          <p className="mt-4">
            Instead of considering a collection finished once its patterns have
            been documented and published, we should continuously maintain it,
            collect feedback from engineers who use it and improve it as our
            understanding of the problems evolves.
          </p>
          <p className="mt-4">
            This way of thinking resonates with me, especially now that I am
            trying to document architectural patterns for AI agentic systems.
          </p>
          <p className="mt-4">
            We don&apos;t yet have enough experience building these systems to
            consider any pattern collection complete.
          </p>
          <hr className="mt-14 border-line" />
          <SectionHeading id="are-we-entering-a-new-era-of-software-architecture">
            Are we entering a new era of software architecture?
          </SectionHeading>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/the-evolution-of-new-markets.jpg"
              alt="The Evolution of New Markets"
              width={319}
              height={500}
              className="mx-auto h-auto w-full max-w-sm rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              <span className="font-semibold not-italic text-ink">
                The Evolution of New Markets
              </span>
              <br />
              Paul Geroski
              <br />
              2003
            </figcaption>
          </figure>
          <p className="mt-4">
            To explain where I believe we are today, I would like to refer to a
            book that has nothing directly to do with software architecture.
          </p>
          <p className="mt-4">
            In <em>The Evolution of New Markets</em>, economist Paul Geroski
            explores how new markets emerge, how different technological
            trajectories compete and how dominant designs eventually become
            established.
          </p>
          <p className="mt-4">
            In the early phases of a new market, there is a lot of
            experimentation. Different companies are developing different
            solutions using different approaches, often without knowing which
            technological trajectory will prevail.
          </p>
          <p className="mt-4">
            Over time, the market starts consolidating around certain designs.
            Common abstractions emerge, uncertainty decreases and companies
            start building on top of established foundations.
          </p>
          <p className="mt-4">
            This is the moment Geroski calls the emergence of a{" "}
            <strong className="text-ink">dominant design</strong>. And a
            dominant design does more than settle a technology.{" "}
            <strong className="text-ink">
              It creates a new market category.
            </strong>{" "}
            Before it, there are only experiments: many firms, many shapes, no
            shared name. After it, customers know what to ask for, and a whole
            market grows around it.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/dominant-design.png"
              alt="Geroski's curve: the number of firms rises during entry and peaks when a dominant design emerges, then falls during the shakeout, while the market size grows into a new market category."
              width={1680}
              height={1008}
              className="h-auto w-full rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              Geroski Curve — The rise of dominant design.
            </figcaption>
          </figure>
          <p className="mt-4">
            <strong className="text-ink">
              I believe Domain-Driven Design is the ultimate playbook for
              category design.
            </strong>{" "}
            To me, there is a hidden connection between Geroski&apos;s dominant
            design and Eric Evans&apos;s breakthrough.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/applying-domain-driven-design-to-agent-collaboration/breakthrough.png"
              alt="A chart of refactoring over time: a concept contour slowly emerging in small steps, then a breakthrough when a new concept is realized"
              width={1680}
              height={1050}
              className="h-auto w-full rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              Evans&apos;s Breakthrough — a new concept realized after a long
              stretch of refactoring.
            </figcaption>
          </figure>
          <p className="mt-4">
            Both are moments when a new concept suddenly brings order to
            something that was searching for its form. Evans puts the emphasis
            on a team&apos;s unique understanding of the domain and on a unique
            language to express it. That same language eventually becomes the
            one a market uses to name the category.
          </p>
          <p className="mt-4">
            I believe we are currently experiencing something similar in the AI
            agent space.
          </p>
          <p className="mt-4">
            While there has already been some consolidation around the
            underlying architecture of large language models, the architecture
            of systems built around those models is still emerging.
          </p>
          <p className="mt-4">
            We are still trying to understand fundamental problems:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>How should an agent loop be modeled?</li>
            <li>How should agents communicate and coordinate their work?</li>
            <li>How should agents persist and recover their state?</li>
            <li>How should agents remember things across multiple sessions?</li>
            <li>
              How should agents become aware of changes in their environment?
            </li>
            <li>
              How much of an agent&apos;s behavior should be predefined by
              software engineers?
            </li>
          </ul>
          <p className="mt-4">
            Different engineers and companies are approaching these problems in
            different ways. We are still discovering the concepts, processes and
            abstractions that belong to this new discipline.
          </p>
          <p className="mt-4">
            But we are still waiting for a{" "}
            <strong className="text-ink">dominant design</strong> in the space
            of agent collaboration.
          </p>
          <p className="mt-4">
            In Geroski&apos;s terms, AI today is in the phase before a dominant
            design emerges: a period of chaos, with many experiments running
            side by side and no one yet knowing which will last.{" "}
            <strong className="text-ink">
              In this phase, the winners are not the companies that gain early
              traction.
            </strong>{" "}
            They are the ones that keep watching the technological
            trajectories, figure out what is still missing, and build the
            thing the market ends up selecting.
          </p>
          <SectionHeading id="towards-a-pattern-language-for-ai-agents">
            Towards a Pattern Language for AI Agents
          </SectionHeading>
          <p className="mt-4">
            Over the past few years, while developing platforms and frameworks
            for AI agents, I have been trying to identify recurring problems in
            agentic systems and document possible solutions to them.
          </p>
          <p className="mt-4">
            This led me to start building my own collection of architectural
            patterns:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <Link href="/design-patterns/loop-checkpoints" className={textLink}>
                Loop Checkpoints
              </Link>{" "}
              — version control for agent execution and state recovery.
            </li>
            <li>
              <Link href="/design-patterns/loop-breakpoint" className={textLink}>
                Loop Breakpoint
              </Link>{" "}
              — interception and evaluation of instructions during agent
              execution.
            </li>
            <li>
              <Link href="/design-patterns/behavior-policy" className={textLink}>
                Behavior Policy
              </Link>{" "}
              — enabling agents to change their behavior at runtime.
            </li>
            <li>
              <Link
                href="/design-patterns/llm-gateway"
                className={textLink}
              >
                LLM Gateway
              </Link>{" "}
              — providing a unified interface for interacting with different
              language model providers.
            </li>
          </ul>
          <p className="mt-4">
            Some of these patterns emerged from my own experimentation, while
            others are adaptations of well-established software design patterns.
          </p>
          <p className="mt-4">
            For example, while developing{" "}
            <a
              href="https://hronika.io"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Hronika
            </a>
            , I used the Memento Design Pattern to provide state recovery for AI
            agents.
          </p>
          <p className="mt-4">
            My ambition is to eventually connect these patterns into something
            larger — a{" "}
            <strong className="text-ink">
              Pattern Language for AI Agents
            </strong>
            .
          </p>
          <p className="mt-4">
            My personal opinion is that we should reduce the amount of hardcoded
            behavior around AI agents. Instead of explicitly programming every
            step of their behavior, we should provide them with the
            infrastructure, abstractions and capabilities they need to make
            decisions themselves.
          </p>
          <p className="mt-4">
            Through tools, skills, MCP servers and other interfaces, we can
            provide agents with capabilities to connect, communicate,
            coordinate, remember, recover their state and become aware of their
            environment.
          </p>
          <p className="mt-4">
            This is the architecture of agent harnesses. But the abstractions
            and the pattern language inside these tools and MCP servers will
            remain just as important.
          </p>
          <p className="mt-4">
            The best example is code itself. Agents are powerful at generating
            code because programming languages give them a coherent set of
            abstractions to compose.
          </p>
          <p className="mt-4">
            Another example is grep. Agents go far beyond the way humans use it,
            constructing complex grep commands to find exactly what they need.
            Similarly, connecting an AWS profile to an agent lets it deploy
            infrastructure to the cloud at the speed of thought, composing
            complex commands that would take a human hours to construct.
          </p>
          <p className="mt-4">
            All three examples show that agents need a pattern language and the
            right abstractions to shine. The better we abstract our MCP servers,
            and the more coherent their language is, the more powerful agents
            will become.
          </p>
          <p className="mt-4">
            Of course, we still need to establish boundaries, permissions and
            rules within which agents can operate.
          </p>
          <p className="mt-4">
            But I believe we are entering a completely different era of software
            development.
          </p>
          <p className="mt-4">
            For decades, we have primarily been building software for people. We
            are now entering an era where we will increasingly build software
            for AI agents.
          </p>
          <p className="mt-4">
            This introduces an entirely new set of architectural problems, and
            with them, an opportunity to discover an entirely new language of
            patterns.
          </p>
          <SectionHeading id="conclusion">Conclusion</SectionHeading>
          <p className="mt-4">
            Alexander believed that the people who live in a building must
            participate in designing it. Eric Evans brought a similar idea to
            software: listen to domain experts. But he also recognized that we
            will sometimes encounter experts with different views of the same
            domain.
          </p>
          <p className="mt-4">
            This is very close to the competing technological trajectories Paul
            Geroski described. And both of them arrived at the same conclusion:
            as creators of a market or of a piece of software, we have to make a
            decision about which design wins.
          </p>
          <p className="mt-4">
            <strong className="text-ink">
              AI brings us a big opportunity to close the gap that has always
              stood between us and domain experts.
            </strong>{" "}
            Large language models already carry the knowledge of domain experts
            across almost every field.
          </p>
          <p className="mt-4">
            And as AI technology advances further and finds its way into
            hardware design and 3D printing, I believe it will one day enable
            Alexander&apos;s vision: the people who live in a building designing
            beautiful architecture themselves, guided by the principles of
            Christopher Alexander and Eric Evans.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/the-legacy-of-a-pattern-language/sala-house.png"
              alt="AI-generated drawing of the Sala House on a wooded hillside: a two-story block with striped bands, a tall striped tower behind it, a curved terrace wall in front and a small cube-shaped annex."
              width={1680}
              height={1120}
              className="h-auto w-full rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              An AI-generated interpretation of the Sala House, Albany,
              California (1984) — the first house Christopher Alexander
              designed and built in the United States.
            </figcaption>
          </figure>
          <hr className="mt-14 border-line" />
          <SectionHeading id="references">References</SectionHeading>
          <h3 id="books" className="mt-8 text-[15px] text-ink">
            Books
          </h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-[14px]">
              <thead>
                <tr className="border-b border-line text-ink">
                  <th className="py-2 pr-4 font-semibold">Year</th>
                  <th className="py-2 pr-4 font-semibold">Author</th>
                  <th className="py-2 pr-4 font-semibold">Book</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">1977</td>
                  <td className="py-2 pr-4 align-top">
                    Christopher Alexander et al.
                  </td>
                  <td className="py-2 pr-4 align-top">A Pattern Language</td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">1979</td>
                  <td className="py-2 pr-4 align-top">Christopher Alexander</td>
                  <td className="py-2 pr-4 align-top">
                    The Timeless Way of Building
                  </td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">1990</td>
                  <td className="py-2 pr-4 align-top">
                    Rebecca Wirfs-Brock, Brian Wilkerson, Lauren Wiener
                  </td>
                  <td className="py-2 pr-4 align-top">
                    Designing Object-Oriented Software
                  </td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">1994</td>
                  <td className="py-2 pr-4 align-top">
                    Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides
                  </td>
                  <td className="py-2 pr-4 align-top">Design Patterns</td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">1996</td>
                  <td className="py-2 pr-4 align-top">
                    Frank Buschmann et al.
                  </td>
                  <td className="py-2 pr-4 align-top">
                    Pattern-Oriented Software Architecture: A System of Patterns
                  </td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">1996</td>
                  <td className="py-2 pr-4 align-top">
                    Mary Shaw, David Garlan
                  </td>
                  <td className="py-2 pr-4 align-top">
                    Software Architecture: Perspectives on an Emerging
                    Discipline
                  </td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">2000</td>
                  <td className="py-2 pr-4 align-top">
                    Douglas C. Schmidt, Michael Stal, Hans Rohnert, Frank
                    Buschmann
                  </td>
                  <td className="py-2 pr-4 align-top">
                    Pattern-Oriented Software Architecture, Volume 2: Patterns
                    for Concurrent and Networked Objects
                  </td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">2002–2005</td>
                  <td className="py-2 pr-4 align-top">Christopher Alexander</td>
                  <td className="py-2 pr-4 align-top">
                    The Nature of Order, Volumes I–IV
                  </td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">2002</td>
                  <td className="py-2 pr-4 align-top">Martin Fowler et al.</td>
                  <td className="py-2 pr-4 align-top">
                    Patterns of Enterprise Application Architecture
                  </td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">2002</td>
                  <td className="py-2 pr-4 align-top">
                    Rebecca Wirfs-Brock, Alan McKean
                  </td>
                  <td className="py-2 pr-4 align-top">
                    Object Design: Roles, Responsibilities, and Collaborations
                  </td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">2003</td>
                  <td className="py-2 pr-4 align-top">Eric Evans</td>
                  <td className="py-2 pr-4 align-top">
                    Domain-Driven Design: Tackling Complexity in the Heart of
                    Software
                  </td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">2003</td>
                  <td className="py-2 pr-4 align-top">
                    Gregor Hohpe, Bobby Woolf
                  </td>
                  <td className="py-2 pr-4 align-top">
                    Enterprise Integration Patterns
                  </td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">2003</td>
                  <td className="py-2 pr-4 align-top">Paul Geroski</td>
                  <td className="py-2 pr-4 align-top">
                    The Evolution of New Markets
                  </td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">2004</td>
                  <td className="py-2 pr-4 align-top">
                    Michael Kircher, Prashant Jain
                  </td>
                  <td className="py-2 pr-4 align-top">
                    Pattern-Oriented Software Architecture, Volume 3: Patterns
                    for Resource Management
                  </td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">2007</td>
                  <td className="py-2 pr-4 align-top">
                    Frank Buschmann, Kevlin Henney, Douglas C. Schmidt
                  </td>
                  <td className="py-2 pr-4 align-top">
                    A Pattern Language for Distributed Computing
                  </td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">2007</td>
                  <td className="py-2 pr-4 align-top">
                    Frank Buschmann, Kevlin Henney, Douglas C. Schmidt
                  </td>
                  <td className="py-2 pr-4 align-top">
                    Pattern-Oriented Software Architecture, Volume 5: On
                    Patterns and Pattern Languages
                  </td>
                </tr>
                <tr className="border-b border-line/50">
                  <td className="py-2 pr-4 align-top">2018</td>
                  <td className="py-2 pr-4 align-top">Chris Richardson</td>
                  <td className="py-2 pr-4 align-top">
                    Microservices Patterns
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3
            id="papers-and-presentations"
            className="mt-8 text-[15px] text-ink"
          >
            Papers and presentations
          </h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              Kent Beck and Ward Cunningham (1987) —{" "}
              <a
                href="https://c2.com/doc/oopsla87.html"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Using Pattern Languages for Object-Oriented Programs
              </a>
            </li>
            <li>
              Hector Garcia-Molina and Kenneth Salem (1987) —{" "}
              <a
                href="https://doi.org/10.1145/38713.38742"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Sagas
              </a>
            </li>
            <li>
              Doug Lea (1993) —{" "}
              <a
                href="https://www.patternlanguage.com/bios/douglea.htm"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Christopher Alexander: An Introduction for Object-Oriented
                Designers
              </a>
            </li>
            <li>
              Christopher Alexander (1996) —{" "}
              <a
                href="https://www.patternlanguage.com/archive/ieee.html"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                The Origins of Pattern Theory, the Future of the Theory, and the
                Generation of a Living World
              </a>
            </li>
            <li>
              Alistair Cockburn (2005) —{" "}
              <a
                href="https://alistair.cockburn.us/hexagonal-architecture/"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Hexagonal Architecture
              </a>
            </li>
            <li>
              Christopher Alexander —{" "}
              <a
                href="https://www.youtube.com/watch?v=150JBae2XtA"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Video on architectural philosophy
              </a>
            </li>
            <li>
              Rebecca Wirfs-Brock and Lise Hvatum (2026) —{" "}
              <a
                href="https://wirfs-brock.com/rebecca/papers/valueofpatterncollections/"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                The Value of Pattern Collections
              </a>
            </li>
          </ul>
          <h3
            id="online-pattern-collections"
            className="mt-8 text-[15px] text-ink"
          >
            Online pattern collections
          </h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <a
                href="https://www.hillside.net/"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                The Hillside Group
              </a>
            </li>
            <li>
              <a
                href="https://martinfowler.com/eaaCatalog/"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Patterns of Enterprise Application Architecture
              </a>
            </li>
            <li>
              <a
                href="https://www.enterpriseintegrationpatterns.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Enterprise Integration Patterns
              </a>
            </li>
            <li>
              <a
                href="https://microservices.io/patterns/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Microservice Architecture Pattern Language
              </a>
            </li>
            <li>
              <a
                href="https://wirfs-brock.com/rebecca/"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Rebecca Wirfs-Brock&apos;s research and publications
              </a>
            </li>
            <li>
              <Link href="/design-patterns" className={textLink}>
                Design Patterns — Miodrag Vilotijević
              </Link>
            </li>
          </ul>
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
