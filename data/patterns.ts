export type PatternGroup = {
  slug: string;
  title: string;
};

export type PatternEntry = {
  slug: string;
  name: string;
  seoTitle: string;
  summary: string;
  href: string;
  /** What kind of solution it is. */
  type: "creational" | "structural" | "behavioral" | "security";
  /** Which subdomain of the agent harness it belongs to. */
  domain: string;
};

export const patternTypes: PatternGroup[] = [
  { slug: "creational", title: "Creational" },
  { slug: "structural", title: "Structural" },
  { slug: "behavioral", title: "Behavioral" },
  { slug: "security", title: "Security" },
];

/** The subdomains of the agent harness, in the same order as on its page. */
export const patternDomains: PatternGroup[] = [
  { slug: "agent-control", title: "Agent Control" },
  { slug: "agent-behavior", title: "Agent Behavior" },
  { slug: "agent-memory", title: "Agent Memory" },
  { slug: "agent-collaboration", title: "Agent Collaboration" },
  { slug: "process-execution", title: "Process Execution" },
  { slug: "agent-security", title: "Agent Security" },
  { slug: "agent-recovery", title: "Agent Recovery" },
];

export const patterns: PatternEntry[] = [
  {
    slug: "loop-checkpoint",
    name: "Checkpoint",
    seoTitle: "Checkpoint (Loop Checkpoint)",
    summary:
      "A behavioral design pattern that gives AI agents version control over their execution.",
    href: "/design-patterns/loop-checkpoint",
    type: "behavioral",
    domain: "agent-recovery",
  },
  {
    slug: "dna",
    name: "DNA",
    seoTitle: "DNA Pattern for AI Agents",
    summary:
      "A behavioral design pattern that enables an agent to change its behavior at runtime.",
    href: "/design-patterns/dna",
    type: "behavioral",
    domain: "agent-behavior",
  },
  {
    slug: "gearbox",
    name: "Gearbox",
    seoTitle: "Gearbox",
    summary:
      "A behavioral design pattern that changes how an agent loop advances while it is running.",
    href: "/design-patterns/gearbox",
    type: "behavioral",
    domain: "agent-control",
  },
  {
    slug: "backlog",
    name: "Backlog",
    seoTitle: "Backlog (Loop Backlog)",
    summary:
      "A structural design pattern that keeps an agent's instructions in a shared backlog, so people and other agents can see them, steer them, or take them over.",
    href: "/design-patterns/backlog",
    type: "structural",
    domain: "agent-collaboration",
  },
  {
    slug: "process",
    name: "Process",
    seoTitle: "Process (Agent Process)",
    summary:
      "A structural design pattern that wraps every agent instruction in a process, so inference, tool calls and scripts can be seen, stopped and measured in the same way.",
    href: "/design-patterns/process",
    type: "structural",
    domain: "process-execution",
  },
  {
    slug: "llm-gateway",
    name: "LLM Gateway",
    seoTitle: "LLM Gateway Pattern for AI Agents",
    summary:
      "A structural design pattern that provides a uniform interface for invoking language models from different providers.",
    href: "/design-patterns/llm-gateway",
    type: "structural",
    domain: "process-execution",
  },
  {
    slug: "request-builder",
    name: "Request Builder",
    seoTitle: "Request Builder Pattern for LLM Requests",
    summary:
      "A creational design pattern that represents each model feature as a separate object that can be added to a request.",
    href: "/design-patterns/request-builder",
    type: "creational",
    domain: "process-execution",
  },
  {
    slug: "skills-over-mcp",
    name: "Skills over MCP",
    seoTitle: "Skills over MCP Pattern for AI Agents",
    summary:
      "A structural design pattern that publishes agent skills on an MCP server, so agents can discover and load them when needed.",
    href: "/design-patterns/skills-over-mcp",
    type: "structural",
    domain: "agent-behavior",
  },
  {
    slug: "rule-of-two",
    name: "Rule of Two",
    seoTitle: "Rule of Two Pattern for AI Agent Security",
    summary:
      "A security design pattern that limits an agent session to at most two of three dangerous properties, requiring human approval when all three are needed.",
    href: "/design-patterns/rule-of-two",
    type: "security",
    domain: "agent-security",
  },
];
