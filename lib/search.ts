import { glossary, glossarySections } from "@/data/glossary";
import { patternDomains, patterns, patternTypes } from "@/data/patterns";
import { getAllPostsByDate } from "@/data/posts";

export type SearchKind = "pattern" | "term" | "article" | "page";

export type SearchItem = {
  kind: SearchKind;
  title: string;
  description: string;
  href: string;
  /** Short label on the right side of a result. */
  label: string;
  /** Other names people may type, such as "Code Mode" or "MCP". */
  aliases: string;
  /** Longer text that is searched but not shown. */
  text: string;
};

export type SearchGroup = { title: string; items: SearchItem[] };

const groupTitles: Record<SearchKind, string> = {
  pattern: "Design Patterns",
  term: "Agent Glossary",
  article: "Articles",
  page: "Pages",
};

const MAX_PER_GROUP = 5;

function sectionTitle(
  sections: { slug: string; title: string }[],
  slug: string,
) {
  return sections.find((section) => section.slug === slug)?.title ?? "";
}

const items: SearchItem[] = [
  ...patterns.map((entry) => ({
    kind: "pattern" as const,
    title: entry.name,
    description: entry.summary,
    href: entry.href,
    label: sectionTitle(patternTypes, entry.type),
    aliases: `${entry.seoTitle} ${entry.slug}`,
    text: sectionTitle(patternDomains, entry.domain),
  })),
  ...glossary.map((entry) => ({
    kind: "term" as const,
    title: entry.term,
    description: entry.definition,
    href: entry.href,
    label: sectionTitle(glossarySections, entry.section),
    aliases: `${entry.seoTitle} ${entry.slug}`,
    text: entry.seoDescription,
  })),
  ...getAllPostsByDate().map((post) => ({
    kind: "article" as const,
    title: post.title,
    description: post.description,
    href: post.href,
    label: post.author.name,
    aliases: post.slug,
    text: post.author.name,
  })),
  ...[
    {
      title: "Patterns",
      description: "A growing collection of design patterns for AI systems.",
      href: "/patterns",
    },
    {
      title: "Agent Glossary",
      description: "Concise explanations for the concepts behind AI agents.",
      href: "/agent-glossary",
    },
    {
      title: "Blog",
      description: "All articles.",
      href: "/blog",
    },
    {
      title: "About us",
      description: "The people behind A Pattern Language for AI Agents.",
      href: "/about",
    },
  ].map((page) => ({
    ...page,
    kind: "page" as const,
    label: "Page",
    aliases: "",
    text: "",
  })),
];

// Lowercase, without accents, so "todorovic" finds "Todorović".
function words(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

const index = items.map((item) => ({
  item,
  title: words(item.title),
  aliases: words(item.aliases),
  text: words(`${item.description} ${item.text}`),
}));

function scoreToken(token: string, entry: (typeof index)[number]): number {
  if (entry.title.includes(token)) return 50;
  if (entry.title.some((word) => word.startsWith(token))) return 40;
  if (entry.aliases.some((word) => word.startsWith(token))) return 25;
  // Inside a word only for longer input, so "ai" does not find "explain".
  if (token.length > 2 && entry.title.some((word) => word.includes(token))) {
    return 15;
  }
  if (entry.text.some((word) => word.startsWith(token))) return 5;
  return 0;
}

/** Best match first, then the rest by kind. Every typed word has to match. */
export function search(query: string): SearchGroup[] {
  const tokens = words(query);
  if (tokens.length === 0) return [];
  const phrase = tokens.join(" ");

  const matches = index
    .flatMap((entry) => {
      const scores = tokens.map((token) => scoreToken(token, entry));
      if (scores.includes(0)) return [];
      let score = scores.reduce((sum, value) => sum + value, 0) / tokens.length;
      const title = entry.title.join(" ");
      if (title === phrase) score += 100;
      else if (title.startsWith(phrase)) score += 30;
      else if (entry.aliases.join(" ").includes(phrase)) score += 20;
      return [{ item: entry.item, score }];
    })
    .sort((a, b) => b.score - a.score)
    .map((match) => match.item);

  if (matches.length === 0) return [];

  const [top, ...rest] = matches;
  const groups = new Map<SearchKind, SearchItem[]>();
  for (const item of rest) {
    const group = groups.get(item.kind) ?? [];
    if (group.length < MAX_PER_GROUP) group.push(item);
    groups.set(item.kind, group);
  }

  return [
    { title: "Top Hit", items: [top] },
    ...[...groups].map(([kind, group]) => ({
      title: groupTitles[kind],
      items: group,
    })),
  ];
}
