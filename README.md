# A Pattern Language for AI Agents

A Pattern Language for AI Agents is a movement of engineers who spot recurring problems in building agents and harnesses, and shape solutions others can reuse.

Every pattern takes several iterations to get right, so every discussion, proposal, or suggestion counts. [Join Discord](https://discord.gg/xuH9DwWQqx).

## Vision

The vision behind this project is in [**The Legacy of A Pattern Language**](https://www.aipatterns.io/blog/the-legacy-of-a-pattern-language): how Christopher Alexander's _A Pattern Language_ shaped software design, from the Gang of Four and Domain-Driven Design to AI agents.

## Contributing

**Connect and discuss before you open a pull request.** Reach out on [Discord](https://discord.gg/xuH9DwWQqx) or [open an issue](https://github.com/jigjoy-ai/ai-patterns/issues/new) first, so we can agree on the idea before any work starts. Pull requests that weren't discussed first will be closed.

## Design Patterns

[Browse all patterns →](https://www.aipatterns.io/design-patterns)

| Pattern | Type | Summary |
| --- | --- | --- |
| [Checkpoint](https://www.aipatterns.io/design-patterns/loop-checkpoint) | Recovery | Gives AI agents version control over their execution, so they can recover their state. Also known as Loop Checkpoint. |
| [DNA](https://www.aipatterns.io/design-patterns/dna) | Behavior | Enables an agent to change its behavior at runtime. |
| [Gearbox](https://www.aipatterns.io/design-patterns/gearbox) | Behavior | Changes how an agent loop advances while it is running. |
| [Backlog](https://www.aipatterns.io/design-patterns/backlog) | Collaboration | Keeps an agent's instructions in a shared backlog, so people and other agents can see them, steer them, or take them over. Also known as Loop Backlog. |
| [Gateway](https://www.aipatterns.io/design-patterns/llm-gateway) | Integration | Provides a uniform interface for invoking language models from different providers. Also known as LLM Gateway. |
| [Capability](https://www.aipatterns.io/design-patterns/capability) | Integration | Represents each model feature as a separate object that can be added to a request. |
| [Skills over MCP](https://www.aipatterns.io/design-patterns/skills-over-mcp) | Integration | Publishes agent skills on an MCP server, so agents can discover and load them when needed. |

## Agent Glossary

[Browse the full glossary →](https://www.aipatterns.io/agent-glossary)

### Agent Terms

| Term | Definition |
| --- | --- |
| [Agent](https://www.aipatterns.io/agent-glossary/agent) | An artificial intelligence system that can understand a goal, make decisions, use tools, and take actions to accomplish a task with minimal human intervention. |
| [Agent Loop](https://www.aipatterns.io/agent-glossary/agent-loop) | A repeated cycle of inference, tool execution, and feedback through which an agent works toward a goal. |
| [Agent Harness](https://www.aipatterns.io/agent-glossary/agent-harness) | The software that runs and manages an agent, including its loop, state, memory, and access to tools and skills. |
| [Agent Skills](https://www.aipatterns.io/agent-glossary/agent-skills) | An open format for giving agents specialized knowledge and steps to follow for specific tasks. |
| [Model Context Protocol (MCP)](https://www.aipatterns.io/agent-glossary/model-context-protocol) | An open protocol that lets an agent discover tools, call them, and retrieve additional context from a server. |

### LLM Fundamentals

| Term | Definition |
| --- | --- |
| [Context](https://www.aipatterns.io/agent-glossary/context) | The information available to a model when generating a response. |
| [Context Items](https://www.aipatterns.io/agent-glossary/context-items) | The individual pieces of information that make up a model's context. |
| [Context Window](https://www.aipatterns.io/agent-glossary/context-window) | The maximum number of tokens a model can process during generation, including input and output. |
| [Model](https://www.aipatterns.io/agent-glossary/model) | A trained AI system that generates content from the context it receives. |
| [Assistant Message](https://www.aipatterns.io/agent-glossary/assistant-message) | A context item containing the model's final response to the user. |
| [Reasoning](https://www.aipatterns.io/agent-glossary/reasoning) | A capability of reasoning models to work through a problem before producing an answer or requesting a tool call. |
| [System Prompt](https://www.aipatterns.io/agent-glossary/system-prompt) | Additional context that describes how the agent should behave. |
| [Tool Call](https://www.aipatterns.io/agent-glossary/tool-call) | A directive issued by a model to execute a function with specific arguments. |
| [User Prompt](https://www.aipatterns.io/agent-glossary/user-prompt) | Input provided to a model by a user or an application. |

## About us

We're [Miodrag Vilotijević](https://x.com/Mijuraaa) and [Miodrag Todorović](https://x.com/lotus_sbc), co-founders of JigJoy. For the last three years, we have been building open-source AI projects: a vibe coding platform, a TypeScript framework for concurrent agents, a software factory on top of it, and [Hronika](https://hronika.io), version control for AI agents. Along the way, we noticed established patterns and introduced our own to solve the problems we ran into. This project collects them.

Want to contribute a pattern? Contact us at [miodrag.vilotijevic@jigjoy.ai](mailto:miodrag.vilotijevic@jigjoy.ai).
