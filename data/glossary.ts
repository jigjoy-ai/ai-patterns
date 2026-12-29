export type GlossarySection = {
  slug: string;
  title: string;
};

export type GlossaryEntry = {
  slug: string;
  term: string;
  seoTitle: string;
  definition: string;
  /** Meta description for search results and link previews. */
  seoDescription: string;
  href: string;
  section: string;
};

export const glossarySections: GlossarySection[] = [
  { slug: "fundamentals", title: "Fundamentals" },
  { slug: "context-structure", title: "Context Structure" },
  { slug: "processes", title: "Processes" },
];

// Listed in reading order: each section goes from basic terms to the ones that
// build on them.
export const glossary: GlossaryEntry[] = [
  {
    slug: "model",
    term: "Model",
    seoTitle: "Model",
    definition:
      "A trained AI system that generates content from the context it receives.",
    seoDescription:
      "What is a model in an AI agent? Learn how an LLM turns context into answers and tool calls, and what reasoning and structured output add.",
    href: "/agent-glossary/model",
    section: "fundamentals",
  },
  {
    slug: "tool",
    term: "Tool",
    seoTitle: "Tool",
    definition:
      "A function a model can ask to use, such as searching the web or reading a file.",
    seoDescription:
      "What is a tool in an AI agent? Learn how a name, description, and parameters tell a model what a tool does and when to use it.",
    href: "/agent-glossary/tool",
    section: "fundamentals",
  },
  {
    slug: "model-context-protocol",
    term: "Model Context Protocol (MCP)",
    seoTitle: "Model Context Protocol (MCP)",
    definition:
      "An open protocol that lets an agent discover tools, call them, and retrieve additional context from a server.",
    seoDescription:
      "What is MCP? Learn how the Model Context Protocol lets AI agents discover tools, call them, and get more context from a server.",
    href: "/agent-glossary/model-context-protocol",
    section: "fundamentals",
  },
  {
    slug: "skills",
    term: "Skills",
    seoTitle: "Skills (Agent Skills)",
    definition:
      "An open format for giving agents specialized knowledge and steps to follow for specific tasks.",
    seoDescription:
      "What are skills, or Agent Skills? Learn how a SKILL.md file gives AI agents specialized knowledge and steps, loaded only when a task needs them.",
    href: "/agent-glossary/skills",
    section: "fundamentals",
  },
  {
    slug: "agent",
    term: "Agent",
    seoTitle: "Agent",
    definition:
      "An artificial intelligence system that can understand a goal, make decisions, use tools, and take actions to accomplish a task with minimal human intervention.",
    seoDescription:
      "What is an AI agent? Learn how a model, tools, and a loop work together to reach a goal with little human help.",
    href: "/agent-glossary/agent",
    section: "fundamentals",
  },
  {
    slug: "harness",
    term: "Harness",
    seoTitle: "Harness (Agent Harness)",
    definition:
      "The software that runs and manages an agent, including its loop, state, memory, and access to tools and skills.",
    seoDescription:
      "What is an agent harness? Learn its subdomains, from memory to security and recovery, and why Agent Control is the core domain.",
    href: "/agent-glossary/harness",
    section: "fundamentals",
  },
  {
    slug: "context",
    term: "Context",
    seoTitle: "Context",
    definition:
      "The information available to a model when generating a response.",
    seoDescription:
      "What is LLM context? Learn what a model sees when it generates a response, from the system prompt to tool outputs, and how it differs from memory.",
    href: "/agent-glossary/context",
    section: "context-structure",
  },
  {
    slug: "context-items",
    term: "Context Items",
    seoTitle: "Context Items",
    definition:
      "The individual pieces of information that make up a model's context.",
    seoDescription:
      "The items that make up an LLM's context: system prompt, user prompt, reasoning, tool call, code execution, their outputs, and model answer.",
    href: "/agent-glossary/context-items",
    section: "context-structure",
  },
  {
    slug: "context-window",
    term: "Context Window",
    seoTitle: "Context Window",
    definition:
      "The most tokens a model can handle at once, counting both input and output.",
    seoDescription:
      "What is a context window? Learn how input and output tokens share one limit, and what happens when an AI agent's context gets too long.",
    href: "/agent-glossary/context-window",
    section: "context-structure",
  },
  {
    slug: "system-prompt",
    term: "System Prompt",
    seoTitle: "System Prompt",
    definition:
      "Instructions that tell the model how to behave.",
    seoDescription:
      "What is a system prompt? Learn how instructions tell an AI agent how to behave, and how system messages differ from developer messages.",
    href: "/agent-glossary/system-prompt",
    section: "context-structure",
  },
  {
    slug: "user-prompt",
    term: "User Prompt",
    seoTitle: "User Prompt",
    definition:
      "What a user or an application asks the model.",
    seoDescription:
      "What is a user prompt? Learn how a user or an application gives input to an LLM, with an example, and what people mean by the word prompt.",
    href: "/agent-glossary/user-prompt",
    section: "context-structure",
  },
  {
    slug: "reasoning",
    term: "Reasoning",
    seoTitle: "Reasoning",
    definition:
      "The thinking a model does before it answers or asks for a tool.",
    seoDescription:
      "What is LLM reasoning? Learn how reasoning models work through a problem before they answer, and how reasoning effort affects speed and cost.",
    href: "/agent-glossary/reasoning",
    section: "context-structure",
  },
  {
    slug: "tool-call",
    term: "Tool Call",
    seoTitle: "Tool Call",
    definition:
      "A context item in which the model asks to use a tool.",
    seoDescription:
      "What is a tool call? See what an LLM generates when it asks to use a tool: the tool's name, its arguments, and an ID that links to the output.",
    href: "/agent-glossary/tool-call",
    section: "context-structure",
  },
  {
    slug: "code-execution",
    term: "Code Execution",
    seoTitle: "Code Execution",
    definition:
      "A context item with a script the model wrote to call tools.",
    seoDescription:
      "What is code execution in an LLM's context? See how a model writes one script that calls many tools, instead of making separate tool calls.",
    href: "/agent-glossary/code-execution",
    section: "context-structure",
  },
  {
    slug: "code-execution-output",
    term: "Code Execution Output",
    seoTitle: "Code Execution Output",
    definition:
      "A context item with what the script returned after it ran.",
    seoDescription:
      "What is code execution output? Learn how a script returns only its final result to the model and keeps raw tool data out of the context.",
    href: "/agent-glossary/code-execution-output",
    section: "context-structure",
  },
  {
    slug: "assistant-message",
    term: "Model Answer",
    seoTitle: "Model Answer",
    definition:
      "The model's answer to the user.",
    seoDescription:
      "What is a model answer, or assistant message? Learn how a model's answer to the user is stored in the context and used again in later requests.",
    href: "/agent-glossary/assistant-message",
    section: "context-structure",
  },
  {
    slug: "inference",
    term: "Inference",
    seoTitle: "Inference",
    definition:
      "The process in which a model produces new context items, based on the existing context and the parameters we provide.",
    seoDescription:
      "What is LLM inference? Learn how a model uses the existing context and request parameters to produce new context items, such as answers and tool calls.",
    href: "/agent-glossary/inference",
    section: "processes",
  },
  {
    slug: "streaming-inference",
    term: "Streaming Inference",
    seoTitle: "Streaming Inference (LLM Streaming)",
    definition:
      "The process in which a model streams its response through events, as it generates it.",
    seoDescription:
      "What is streaming inference? Learn how an LLM streams its response through events with partial context items, and why text in a chat appears little by little.",
    href: "/agent-glossary/streaming-inference",
    section: "processes",
  },
  {
    slug: "tool-calling",
    term: "Tool Calling",
    seoTitle: "Tool Calling",
    definition:
      "The process in which a model asks for a tool, the application runs it, and the output goes back to the model.",
    seoDescription:
      "What is tool calling? Follow the four steps, from the model's request to the tool's output, and see who actually runs the tool.",
    href: "/agent-glossary/tool-calling",
    section: "processes",
  },
  {
    slug: "programmatic-tool-calling",
    term: "Programmatic Tool Calling",
    seoTitle: "Programmatic Tool Calling (Code Mode)",
    definition:
      "The process in which a model writes a script that calls tools, instead of asking for each call one by one.",
    seoDescription:
      "What is programmatic tool calling, also known as Code Mode? Learn how a model writes one script that calls many tools, its benefits, and its trade-offs.",
    href: "/agent-glossary/programmatic-tool-calling",
    section: "processes",
  },
  {
    slug: "loop",
    term: "Loop",
    seoTitle: "Loop (Agent Loop)",
    definition:
      "A repeated cycle of inference, tool execution, and feedback through which an agent works toward a goal.",
    seoDescription:
      "What is an agent loop? See how an AI agent repeats inference and tool calls, adds the outputs to its context, and knows when to stop.",
    href: "/agent-glossary/loop",
    section: "processes",
  },
];
