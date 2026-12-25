export type PatternSection = {
  slug: string;
  title: string;
  emerging?: boolean;
};

export type PatternEntry = {
  slug: string;
  name: string;
  seoTitle: string;
  summary: string;
  href: string;
  section: string;
  emerging?: boolean;
};

export const patternSections: PatternSection[] = [
  { slug: "operations", title: "Operations", emerging: true },
  { slug: "behavior", title: "Behavior" },
  { slug: "collaboration", title: "Collaboration" },
  { slug: "recovery", title: "Recovery" },
  { slug: "integration", title: "Integration" },
];

export const patterns: PatternEntry[] = [
  {
    slug: "loop-checkpoint",
    name: "Checkpoint",
    seoTitle: "Checkpoint (Loop Checkpoint)",
    summary:
      "A recovery pattern that gives AI agents version control over their execution.",
    href: "/design-patterns/loop-checkpoint",
    section: "recovery",
    emerging: true,
  },
  {
    slug: "dna",
    name: "DNA",
    seoTitle: "DNA Pattern for AI Agents",
    summary:
      "A behavioral design pattern that enables an agent to change its behavior at runtime.",
    href: "/design-patterns/dna",
    section: "behavior",
    emerging: true,
  },
  {
    slug: "gearbox",
    name: "Gearbox",
    seoTitle: "Gearbox",
    summary:
      "An operational design pattern for changing how an agent loop advances while it is running.",
    href: "/design-patterns/gearbox",
    section: "operations",
  },
  {
    slug: "backlog",
    name: "Backlog",
    seoTitle: "Backlog (Loop Backlog)",
    summary:
      "A collaboration pattern that keeps an agent's instructions in a shared backlog, so people and other agents can see them, steer them, or take them over.",
    href: "/design-patterns/backlog",
    section: "collaboration",
    emerging: true,
  },
  {
    slug: "llm-gateway",
    name: "LLM Gateway",
    seoTitle: "LLM Gateway Pattern for AI Agents",
    summary:
      "An integration pattern that provides a uniform interface for invoking language models from different providers.",
    href: "/design-patterns/llm-gateway",
    section: "integration",
  },
  {
    slug: "request-builder",
    name: "Request Builder",
    seoTitle: "Request Builder Pattern for LLM Requests",
    summary:
      "An integration pattern that represents each model feature as a separate object that can be added to a request.",
    href: "/design-patterns/request-builder",
    section: "integration",
    emerging: true,
  },
  {
    slug: "skills-over-mcp",
    name: "Skills over MCP",
    seoTitle: "Skills over MCP Pattern for AI Agents",
    summary:
      "An integration pattern that publishes agent skills on an MCP server, so agents can discover and load them when needed.",
    href: "/design-patterns/skills-over-mcp",
    section: "integration",
  },
];
