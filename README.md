# A Pattern Language for AI Agents

A Pattern Language for AI Agents is a movement of engineers who spot recurring problems in building agents and harnesses, and shape solutions others can reuse.

Every pattern takes several iterations to get right, so every discussion, proposal, or suggestion counts. [Join Discord](https://discord.gg/xuH9DwWQqx).

## Vision

The vision behind this project is in [**The Legacy of A Pattern Language**](https://www.aipatterns.io/blog/the-legacy-of-a-pattern-language): how Christopher Alexander's _A Pattern Language_ shaped software design, from the Gang of Four and Domain-Driven Design to AI agents.

## Contributing

**Connect and discuss before you open a pull request.** Reach out on [Discord](https://discord.gg/xuH9DwWQqx) or [open an issue](https://github.com/jigjoy-ai/ai-patterns/issues/new) first, so we can agree on the idea before any work starts. Pull requests that weren't discussed first will be closed.

## Design Patterns

[Browse all patterns →](https://www.aipatterns.io/patterns)

| Pattern | Type | Domain | Summary |
| --- | --- | --- | --- |
| [Checkpoint](https://www.aipatterns.io/design-patterns/loop-checkpoint) | Behavioral | Agent Recovery | Gives AI agents version control over their execution, so they can recover their state. Also known as Loop Checkpoint. |
| [DNA](https://www.aipatterns.io/design-patterns/dna) | Behavioral | Agent Behavior | Enables an agent to change its behavior at runtime. |
| [Gearbox](https://www.aipatterns.io/design-patterns/gearbox) | Behavioral | Agent Control | Changes how an agent loop advances while it is running. |
| [Backlog](https://www.aipatterns.io/design-patterns/backlog) | Structural | Agent Collaboration | Keeps an agent's instructions in a shared backlog, so people and other agents can see them, steer them, or take them over. Also known as Loop Backlog. |
| [Process](https://www.aipatterns.io/design-patterns/process) | Structural | Process Execution | Wraps every agent instruction in a process, so inference, tool calls and scripts can be seen, stopped and measured in the same way. Also known as Agent Process. |
| [LLM Gateway](https://www.aipatterns.io/design-patterns/llm-gateway) | Structural | Process Execution | Provides a uniform interface for invoking language models from different providers. |
| [Request Builder](https://www.aipatterns.io/design-patterns/request-builder) | Creational | Process Execution | Represents each model feature as a separate object that can be added to a request. |
| [Skills over MCP](https://www.aipatterns.io/design-patterns/skills-over-mcp) | Structural | Agent Behavior | Publishes agent skills on an MCP server, so agents can discover and load them when needed. |

## Agent Glossary

[Browse the full glossary →](https://www.aipatterns.io/agent-glossary)

### Fundamentals

| Term | Definition |
| --- | --- |
| [Model](https://www.aipatterns.io/agent-glossary/model) | A trained AI system that generates content from the context it receives. |
| [Tool](https://www.aipatterns.io/agent-glossary/tool) | A function a model can ask to use, such as searching the web or reading a file. |
| [Model Context Protocol (MCP)](https://www.aipatterns.io/agent-glossary/model-context-protocol) | An open protocol that lets an agent discover tools, call them, and retrieve additional context from a server. |
| [Skills](https://www.aipatterns.io/agent-glossary/skills) | An open format for giving agents specialized knowledge and steps to follow for specific tasks. |
| [Agent](https://www.aipatterns.io/agent-glossary/agent) | An artificial intelligence system that can understand a goal, make decisions, use tools, and take actions to accomplish a task with minimal human intervention. |
| [Harness](https://www.aipatterns.io/agent-glossary/harness) | The software that runs and manages an agent, including its loop, state, memory, and access to tools and skills. |

### Context Structure

| Term | Definition |
| --- | --- |
| [Context](https://www.aipatterns.io/agent-glossary/context) | The information available to a model when generating a response. |
| [Context Items](https://www.aipatterns.io/agent-glossary/context-items) | The individual pieces of information that make up a model's context. |
| [Context Window](https://www.aipatterns.io/agent-glossary/context-window) | The most tokens a model can handle at once, counting both input and output. |
| [System Prompt](https://www.aipatterns.io/agent-glossary/system-prompt) | Instructions that tell the model how to behave. |
| [User Prompt](https://www.aipatterns.io/agent-glossary/user-prompt) | What a user or an application asks the model. |
| [Reasoning](https://www.aipatterns.io/agent-glossary/reasoning) | The thinking a model does before it answers or asks for a tool. |
| [Tool Call](https://www.aipatterns.io/agent-glossary/tool-call) | A context item in which the model asks to use a tool. |
| [Code Execution](https://www.aipatterns.io/agent-glossary/code-execution) | A context item with a script the model wrote to call tools. |
| [Code Execution Output](https://www.aipatterns.io/agent-glossary/code-execution-output) | A context item with what the script returned after it ran. |
| [Model Answer](https://www.aipatterns.io/agent-glossary/assistant-message) | The model's answer to the user. |

### Processes

| Term | Definition |
| --- | --- |
| [Inference](https://www.aipatterns.io/agent-glossary/inference) | The process in which a model produces new context items, based on the existing context and the parameters we provide. |
| [Tool Calling](https://www.aipatterns.io/agent-glossary/tool-calling) | The process in which a model asks for a tool, the application runs it, and the output goes back to the model. |
| [Programmatic Tool Calling](https://www.aipatterns.io/agent-glossary/programmatic-tool-calling) | The process in which a model writes a script that calls tools, instead of asking for each call one by one. |
| [Loop](https://www.aipatterns.io/agent-glossary/loop) | A repeated cycle of inference, tool execution, and feedback through which an agent works toward a goal. |

## About us

We're [Miodrag Vilotijević](https://x.com/Mijuraaa) and [Miodrag Todorović](https://x.com/lotus_sbc), co-founders of JigJoy. For the last three years, we have been building open-source AI projects: a vibe coding platform, a TypeScript framework for concurrent agents, a software factory on top of it, and [Hronika](https://hronika.io), version control for AI agents. Along the way, we noticed established patterns and introduced our own to solve the problems we ran into. This project collects them.

Want to contribute a pattern? Contact us at [miodrag.vilotijevic@jigjoy.ai](mailto:miodrag.vilotijevic@jigjoy.ai).
