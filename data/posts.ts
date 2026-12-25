import { type Author, authors } from "@/lib/authors";

export type Post = {
  slug: string;
  title: string;
  href: string;
  description: string;
  image: string;
  imageAlt: string;
  publishedAt: string;
  author: Author;
  pinned?: boolean;
};

export const posts: Post[] = [
  {
    slug: "what-is-a-design-pattern",
    title: "What Is a Design Pattern?",
    href: "/blog/what-is-a-design-pattern",
    description:
      "How recurring problems, meaningful names, and Domain-Driven Design bring structure to complex systems.",
    image: "/blog/what-is-a-design-pattern/thumbnail-og.png",
    imageAlt:
      "An empty design pattern card, laid out like a medicine label, with blank fields for name, problem, solution, use when, do not use when, benefits and side effects",
    publishedAt: "2026-12-25T21:00:00.000Z",
    author: authors.vilotijevic,
  },
  {
    slug: "when-a-human-joins-the-chat",
    title: "Our AI Agent Sells Cars on WhatsApp. Then a Salesperson Joins the Chat.",
    href: "/blog/when-a-human-joins-the-chat",
    description:
      "We tried 2 ways to handle a human in the chat. Silence killed chats. Waiting made customers wait. The third way fixed both, and we named it Gearbox.",
    image: "/blog/when-a-human-joins-the-chat/thumbnail-og.png",
    imageAlt:
      "Diagram: the bot's reply goes through a gear; in cruise it is sent to the customer, with the team in the chat it becomes a draft they can send, edit or drop, or that goes out by itself once they are quiet",
    publishedAt: "2026-12-23T12:00:00.000Z",
    author: authors.todorovic,
  },
  {
    slug: "steer-before-dont-censor-after",
    title: "Four Ways I Made My Agent Worse, and One That Made It 7% Better",
    href: "/blog/steer-before-dont-censor-after",
    description:
      "I replayed 153 real customer turns through five ways of making a production sales agent more accurate. Everything that checked the finished answer made it worse. Steering before the model wrote made it better.",
    image: "/blog/steer-before-dont-censor-after/thumbnail-og.png",
    imageAlt:
      "Diagram: model, then a review or rules gate, gives −16% to −25%; facts, then a phase and one line in the prompt, gives +7%",
    publishedAt: "2026-12-23T10:00:00.000Z",
    author: authors.todorovic,
  },
  {
    slug: "agents-build-their-own-tools",
    title: "Your Agent Can Build Its Own Tools. It Just Doesn't Keep Them.",
    href: "/blog/agents-build-their-own-tools",
    description:
      "Do coding agents keep the tools they write for themselves? I ran 72 sessions across Claude Code, Codex, OpenCode and Hermes to find out.",
    image: "/blog/agents-build-their-own-tools/thumbnail-og.png",
    imageAlt:
      "Diagram: code an agent writes in session 1 ends up inline or in /tmp, used in 0 of 12 later sessions; as a script in the repo, used in 3 of 12; or as a skill or plugin, used in 10 of 12 after a restart",
    publishedAt: "2026-12-17T10:00:00.000Z",
    author: authors.todorovic,
  },
  {
    slug: "the-legacy-of-a-pattern-language",
    title: "The Legacy of A Pattern Language",
    href: "/blog/the-legacy-of-a-pattern-language",
    description:
      "How Christopher Alexander's A Pattern Language shaped software architecture: the Gang of Four, POSA, Fowler, Domain-Driven Design, microservices and AI agent patterns.",
    image: "/blog/the-legacy-of-a-pattern-language/thumbnail-og.png",
    imageAlt:
      "Abstract architectural drawing of hatched blocks arranged in linear, central, axial, grid, radial and clustered patterns",
    publishedAt: "2026-12-13T10:00:00.000Z",
    author: authors.vilotijevic,
    pinned: true,
  },
  {
    slug: "visualizing-software-architecture-with-eventcatalog",
    title: "Visualizing Software Architecture with EventCatalog",
    href: "/blog/visualizing-software-architecture-with-eventcatalog",
    description:
      "This article discusses the EventCatalog tool for visualizing software architecture, using Hronika as the example.",
    image:
      "/blog/visualizing-software-architecture-with-eventcatalog/thumbnail-og.png",
    imageAlt:
      "A colored architecture diagram of the Hronika checkpoints service in EventCatalog, with the API gateway, the SDK, and the checkpoints table",
    publishedAt: "2026-12-11T10:00:00.000Z",
    author: authors.vilotijevic,
  },
  {
    slug: "applying-domain-driven-design-to-agent-collaboration",
    title: "Applying Domain-Driven Design to Agent Collaboration",
    href: "/blog/applying-domain-driven-design-to-agent-collaboration",
    description:
      "How understanding a domain, not the technology, decides where a system should be split.",
    image:
      "/blog/applying-domain-driven-design-to-agent-collaboration/thumbnail-og.png",
    imageAlt:
      "Agent loop: context preparation leads to an inference request, which either ends as a model answer or calls a tool that points back to the inference request",
    publishedAt: "2026-12-09T10:00:00.000Z",
    author: authors.vilotijevic,
  },
  {
    slug: "memory-benchmark",
    title: "Preload or Tool Call? Benchmarking How Memory Reaches an AI Agent",
    href: "/blog/memory-benchmark",
    description:
      "When does an AI agent actually need memory? I tested three agents on the same question to find out, and compared two ways of giving them memory: handing it over before every call, or letting the agent look things up itself.",
    image: "/blog/memory-benchmark/thumbnail-og.png",
    imageAlt:
      "Preloaded memory flow: the harness sends the question to a Mem0 search, and the 5 memories with the history and question go to Haiku, which answers",
    publishedAt: "2026-11-25T10:00:00.000Z",
    author: authors.vilotijevic,
  },
  {
    slug: "domain-distillation",
    title: "Domain Distillation: Rethinking AI Agent Architecture",
    href: "/blog/domain-distillation",
    description:
      "How we went from a monolithic multi-agent runtime to an interruptible agent harness and a network connecting AI agents across machines.",
    image: "/blog/domain-distillation/thumbnail-og.png",
    imageAlt:
      "A dense monolith of many concepts distilled into two clean domains, each keeping one essential concept",
    publishedAt: "2026-11-15T10:00:00.000Z",
    author: authors.vilotijevic,
  },
  {
    slug: "we-all-look-the-same",
    title: "We All Look the Same: The Side Effects of Vibe Coding",
    href: "/blog/we-all-look-the-same",
    description: "Vibe coding makes us faster — and more alike.",
    image: "/blog/we-all-look-the-same/thumbnail-og.png",
    imageAlt:
      "A grid of identical products, with one opened under a lens to show the detailed systems under the hood",
    publishedAt: "2026-09-17T10:00:00.000Z",
    author: authors.vilotijevic,
  },
  {
    slug: "the-beauty-of-designing-software",
    title: "The Beauty of Designing Software",
    href: "/blog/the-beauty-of-designing-software",
    description:
      "The beauty of software is discovering concepts that were hidden.",
    image: "/blog/the-beauty-of-designing-software/thumbnail-og.png",
    imageAlt:
      "A viewfinder framing one coherent composition of shapes from a field of scattered ones",
    publishedAt: "2026-07-15T10:00:00.000Z",
    author: authors.vilotijevic,
  },
  {
    slug: "genius-is-obsession",
    title: "Genius is Obsession",
    href: "/blog/genius-is-obsession",
    description:
      "He goes deeper into dominant design — and the world tells him to stop.",
    image: "/blog/genius-is-obsession/thumbnail-og.png",
    imageAlt:
      "Technological trajectories: many experimental paths die out while a few converge on a dominant design",
    publishedAt: "2026-06-23T10:00:00.000Z",
    author: authors.vilotijevic,
  },
  {
    slug: "the-moment-of-joy",
    title: "The Moment of Joy",
    href: "/blog/the-moment-of-joy",
    description: "Every developer knows the euphoria of making something real.",
    image: "/blog/the-moment-of-joy/thumbnail-og.png",
    imageAlt:
      "Nested squares imagined in dash-dot outline become a solid built form, with a spark of joy",
    publishedAt: "2025-08-03T00:00:00.000Z",
    author: authors.vilotijevic,
  },
];

export function getPinnedPosts() {
  return posts.filter((post) => post.pinned);
}

export function getAllPostsByDate() {
  return [...posts].sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt),
  );
}

