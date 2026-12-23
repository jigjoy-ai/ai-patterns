export type PatternEntry = {
  slug: string;
  name: string;
  seoTitle: string;
  summary: string;
  href: string;
  byAuthor?: boolean;
};

export const patterns: PatternEntry[] = [
  {
    slug: "loop-checkpoints",
    name: "Loop Checkpoints",
    seoTitle: "Loop Checkpoints",
    summary:
      "A behavioral design pattern that gives AI agents version control over their execution.",
    href: "/design-patterns/loop-checkpoints",
    byAuthor: true,
  },
  {
    slug: "dna",
    name: "DNA",
    seoTitle: "DNA Pattern for AI Agents",
    summary:
      "A behavioral design pattern that hardcodes an agent's rules, so the model can't skip them and they change only through mutation.",
    href: "/design-patterns/dna",
    byAuthor: true,
  },
  {
    slug: "gearbox",
    name: "Gearbox",
    seoTitle: "Gearbox",
    summary:
      "A behavioral design pattern for changing how an agent loop advances while it is running.",
    href: "/design-patterns/gearbox",
    byAuthor: true,
  },
  {
    slug: "backlog",
    name: "Backlog",
    seoTitle: "Backlog (Loop Backlog)",
    summary:
      "A behavioral design pattern that keeps an agent's instructions in a backlog, so the loop can be seen and steered while it runs.",
    href: "/design-patterns/backlog",
    byAuthor: true,
  },
  {
    slug: "llm-gateway",
    name: "LLM Gateway",
    seoTitle: "LLM Gateway",
    summary:
      "An integration pattern that provides a uniform interface for invoking language models from different providers.",
    href: "/design-patterns/llm-gateway",
  },
];
