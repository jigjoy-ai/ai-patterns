import { glossary } from "@/data/glossary";
import { patterns } from "@/data/patterns";

export type RelatedLink = { title: string; href: string };

/** Terms worth reading next, for each glossary term. */
const termsByTerm: Record<string, string[]> = {
  // Fundamentals
  model: ["inference", "reasoning", "context-window"],
  tool: ["tool-call", "tool-calling", "model-context-protocol"],
  "model-context-protocol": ["tool", "tool-calling", "skills"],
  skills: ["harness", "context", "model-context-protocol"],
  agent: ["model", "tool", "loop", "harness"],
  harness: ["agent", "loop", "skills"],
  // Context Structure
  context: ["context-items", "context-window", "inference"],
  "context-items": ["context", "context-window", "inference"],
  "context-window": ["context", "context-items", "programmatic-tool-calling"],
  "system-prompt": ["user-prompt", "context", "skills"],
  "user-prompt": ["system-prompt", "assistant-message", "context"],
  reasoning: ["model", "inference", "assistant-message"],
  "tool-call": ["tool", "tool-calling", "code-execution"],
  "code-execution": [
    "code-execution-output",
    "programmatic-tool-calling",
    "tool-call",
  ],
  "code-execution-output": [
    "code-execution",
    "programmatic-tool-calling",
    "context-window",
  ],
  "assistant-message": ["user-prompt", "reasoning", "inference"],
  // Processes
  inference: ["model", "context", "reasoning", "loop"],
  "tool-calling": [
    "tool",
    "tool-call",
    "programmatic-tool-calling",
    "loop",
  ],
  "programmatic-tool-calling": [
    "tool-calling",
    "code-execution",
    "code-execution-output",
  ],
  loop: ["inference", "tool-calling", "harness"],
};

/**
 * Terms each pattern builds on. The link works both ways: these terms also
 * list the pattern on their own pages.
 */
const termsByPattern: Record<string, string[]> = {
  gearbox: ["agent", "loop", "harness", "tool-call"],
  backlog: ["agent", "loop", "harness", "tool-call"],
  process: ["harness", "inference", "tool-call", "programmatic-tool-calling"],
  "loop-checkpoint": ["loop", "tool-call"],
  dna: ["agent", "harness", "skills"],
  "llm-gateway": ["model", "inference"],
  "request-builder": ["model", "inference"],
  "skills-over-mcp": ["skills", "model-context-protocol"],
  "rule-of-two": ["agent", "harness", "tool-call"],
};

// A mistyped slug stops the build instead of leaving a link out.
function termLink(slug: string): RelatedLink {
  const entry = glossary.find((item) => item.slug === slug);
  if (!entry) throw new Error(`Unknown glossary term in related.ts: ${slug}`);
  return { title: entry.term, href: entry.href };
}

function patternLink(slug: string): RelatedLink {
  const entry = patterns.find((item) => item.slug === slug);
  if (!entry) throw new Error(`Unknown pattern in related.ts: ${slug}`);
  return { title: entry.name, href: entry.href };
}

export function getRelatedToTerm(slug: string) {
  return {
    terms: (termsByTerm[slug] ?? []).map(termLink),
    patterns: Object.keys(termsByPattern)
      .filter((pattern) => termsByPattern[pattern].includes(slug))
      .map(patternLink),
  };
}

export function getRelatedToPattern(slug: string) {
  return { terms: (termsByPattern[slug] ?? []).map(termLink), patterns: [] };
}
