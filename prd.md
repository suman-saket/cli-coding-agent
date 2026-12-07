    Project Requirements: Build a CLI Coding Agent from Scratch
1. Project Overview
Project Name

My Coding Agent

What Are We Building?

We are building an AI-powered CLI Coding Agent from scratch using TypeScript and Node.js.

The goal is to build a coding agent similar in concept to modern CLI coding agents, while understanding how the underlying agent architecture and harness work.

The agent should eventually be capable of:

Understanding natural language coding instructions.
Exploring an existing codebase.
Reading and understanding source files.
Creating and modifying files.
Executing terminal commands.
Running tests.
Identifying errors.
Fixing code based on execution feedback.
Performing multi-step coding tasks autonomously.
Primary Learning Objective

The main objective is not simply to build a working coding agent.

It is to understand how coding agents are designed and implemented internally.

I want to understand:

What is a coding agent?
What is an agent runtime?
What is an agent harness?
How does an LLM interact with external tools?
How does the agent execution loop work?
How is context managed?
How does the agent interact with the filesystem and terminal?
How are permissions and execution safety handled?
How do modern coding agents coordinate multiple operations?

Build the project as an educational journey.

Core principle: Learn by building, not by blindly using an existing agent framework.

2. Technology Stack

Use the following technologies:

Component	Technology
Programming Language	TypeScript
Runtime	Node.js
CLI Framework	Commander.js
Terminal Formatting	Chalk
Interactive Terminal UI	Ink (optional, future)
LLM Integration	Official OpenAI TypeScript SDK
Schema Validation	Zod
Testing	Vitest
Package Manager	pnpm
Build Tool	tsup
Module System	ESM
Version Control	Git

Use native TypeScript and Node.js capabilities wherever possible.

Restrictions

Do not use the following frameworks initially:

LangChain
LangGraph
CrewAI
Mastra
Existing coding-agent frameworks

The objective is to implement the fundamental agent architecture ourselves.

3. High-Level Architecture

The application should gradually evolve into the following architecture.

3.1 CLI Interface

The user-facing terminal interface.

Responsibilities:

Start the coding agent.
Accept user instructions.
Display agent responses.
Maintain interactive conversations.
Support commands such as /help, /clear, and /exit.
3.2 LLM Client

Responsible for communication with the language model.

Responsibilities:

Connect to the LLM API.
Send messages and conversation history.
Receive model responses.
Support tool-calling responses.
Handle API errors.
Support streaming in a future phase.

Keep LLM communication separate from agent execution logic.

3.3 Agent Runtime / Agent Loop

The core execution engine.

Responsibilities:

Receive user instructions.
Construct model requests.
Process model responses.
Identify tool calls.
Execute tools.
Return tool results to the model.
Continue the execution cycle.
Stop when the task is complete or execution limits are reached.

The fundamental execution cycle:

Think → Act → Observe → Repeat

3.4 Tool Registry

Responsible for registering and managing tools available to the agent.

Every tool should have:

Name.
Description.
Input schema.
Execution function.
Input validation.
Error handling.

The model should be able to request tools, but the application must be responsible for executing them.

3.5 Filesystem Tools

Initially support:

read_file
write_file
list_files
search_files

Requirements:

Restrict filesystem operations to the configured workspace.
Validate paths.
Handle missing files.
Handle permission errors.
Return useful execution results.
3.6 Terminal Execution Tool

Allow the agent to execute development commands.

Examples:

Execute TypeScript files.
Run tests.
Inspect project information.
Run build commands.

Requirements:

Capture stdout and stderr.
Apply execution timeouts.
Handle command failures.
Require approval for potentially destructive or sensitive operations.
Restrict execution to the configured workspace where practical.
3.7 Context Manager

Responsible for maintaining the information needed by the agent.

Initially support:

System instructions.
User messages.
Assistant messages.
Tool calls.
Tool results.
Conversation history.

Later introduce context limits and summarization.

3.8 Permission Manager

Controls what the agent can do.

Examples:

Read files.
Create files.
Modify files.
Execute commands.

Require user approval for potentially destructive or sensitive operations.

4. Development Roadmap

Implement the application incrementally.

Do not implement all phases at once.

Phase 1: Basic CLI + LLM Integration

Goal: Build a basic AI-powered CLI chatbot.

Requirements:

Initialize a TypeScript project.
Configure Node.js and pnpm.
Set up environment variables.
Integrate the OpenAI SDK.
Create an interactive CLI.
Accept user input.
Display model responses.
Maintain basic conversation history.
Handle API errors.

Expected result:

A working CLI chatbot.

Learning objectives:

Understand LLM API communication.
Understand messages and conversation history.
Understand the separation between CLI and LLM client.
Phase 2: Tool Calling

Goal: Enable the LLM to request and execute external functions.

Requirements:

Understand LLM tool-calling capabilities.
Implement a tool registry.
Define tool schemas using Zod.
Implement a calculator tool.
Execute model-requested tools.
Return tool results to the model.
Support multiple tool calls where appropriate.
Handle tool execution errors.

Expected result:

The model can request a tool, the application executes it, and the model can use the result.

Learning objectives:

Understand function calling.
Understand tool schemas.
Understand the difference between requesting a tool and executing it.
Understand the application's responsibility in tool execution.
Phase 3: Filesystem Tools

Goal: Enable the agent to interact with source code.

Implement:

read_file
write_file
list_files
search_files

Requirements:

Restrict operations to the configured workspace.
Validate file paths.
Handle missing files.
Handle invalid inputs.
Return structured results.

Expected result:

The agent can inspect a codebase and create or modify source files.

Learning objectives:

Understand filesystem interaction.
Understand how tools connect LLM reasoning with external actions.
Phase 4: Agent Execution Loop

Goal: Transform the tool-enabled chatbot into a coding agent.

Requirements:

Implement the agent loop.
Support repeated model requests.
Support repeated tool executions.
Return tool results to the LLM.
Detect final responses.
Add configurable maximum iterations.
Handle recoverable errors.
Add execution logging.

Expected result:

The agent can complete a multi-step coding task using multiple tools.

Learning objectives:

Understand the agent execution loop.
Understand Think → Act → Observe → Repeat.
Understand the difference between a chatbot with tools and an autonomous agent.
Phase 5: Terminal Execution

Goal: Enable the agent to execute and validate code.

Requirements:

Implement terminal execution.
Capture command output.
Capture errors.
Add execution timeouts.
Introduce approval mechanisms.
Run TypeScript scripts.
Execute tests.
Send execution results back to the LLM.

Expected result:

The agent can create code, run it, inspect errors, and attempt corrections.

Learning objectives:

Understand execution environments.
Understand feedback loops.
Understand how coding agents validate their own work.
Phase 6: Context Management

Goal: Improve context handling.

Requirements:

Separate context management from the agent loop.
Maintain structured conversation history.
Preserve tool call and result relationships.
Track relevant project information.
Introduce context limits.
Explore summarization.

Expected result:

The agent can maintain useful context during longer coding sessions.

Learning objectives:

Understand context windows.
Understand conversation state.
Understand context management in agent harnesses.
Phase 7: Coding Agent Improvements

Goal: Improve real-world coding capabilities.

Potential features:

Project structure inspection.
Better error handling.
Code debugging.
Test execution.
Git status inspection.
Git diff inspection.
Improved system instructions.
Workspace awareness.
Better terminal output handling.

Expected result:

A useful CLI coding agent capable of handling small development tasks.

Phase 8: Harness Improvements

Goal: Improve reliability and safety.

Potential features:

Permission management.
Tool execution policies.
Execution limits.
Better logging and observability.
Retry handling.
Graceful cancellation.
Context lifecycle management.
Configurable model settings.
Configurable tool availability.

Expected result:

A more reliable and extensible agent harness.

Learning objectives:

Understand why agent harnesses exist.
Understand the relationship between the agent runtime and harness.
Understand how the harness controls execution and manages tools.
Phase 9: Advanced Features

These are future enhancements. Do not implement them initially.

Potential features:

Streaming responses.
Planning.
Sub-agents.
Agent skills.
MCP integration.
Custom commands.
Persistent memory.
Multiple LLM providers.
Codebase indexing.
Retrieval-augmented generation.
Parallel tool execution.

Only introduce these after understanding the fundamentals.

5. Proposed Project Structure

This is an initial architectural suggestion. Adjust it as the project evolves.

text
my-coding-agent/
│
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── tsup.config.ts
├── vitest.config.ts
├── README.md
├── REQUIREMENTS.md
├── .env.example
├── .gitignore
│
├── src/
│   ├── index.ts
│   ├── cli.ts
│   ├── config.ts
│   │
│   ├── llm/
│   │   └── client.ts
│   │
│   ├── agent/
│   │   ├── loop.ts
│   │   └── context.ts
│   │
│   ├── tools/
│   │   ├── registry.ts
│   │   ├── filesystem.ts
│   │   └── terminal.ts
│   │
│   ├── security/
│   │   └── permissions.ts
│   │
│   └── types/
│       └── index.ts
│
└── tests/
    ├── agent.test.ts
    ├── tools.test.ts
    └── filesystem.test.ts


Do not create every file immediately.

Create files only when the corresponding development phase requires them.

6. Non-Functional Requirements
Code Quality
Use strict TypeScript.
Enable strict compiler settings.
Use appropriate types and interfaces.
Keep functions focused.
Prefer modular code.
Avoid unnecessary abstractions.
Write meaningful documentation.
Reliability
Handle API failures.
Handle invalid tool inputs.
Handle filesystem errors.
Handle command execution failures.
Avoid crashes from recoverable errors.
Security
Never expose API keys.
Use environment variables.
Restrict filesystem operations to the workspace.
Require approval for potentially destructive operations.
Apply command execution timeouts.
Do not blindly trust LLM-generated instructions or commands.
Testing
Use Vitest.
Write tests alongside implementation.
Mock LLM responses where appropriate.
Test tool execution independently.
Test error-handling scenarios.
7. Educational Requirements

This is an educational project, not just an implementation task.

For every component, explain:

What is this component?
Why do we need it?
What problem does it solve?
How does it work internally?
How does it communicate with other components?
What happens during execution?
What are the alternatives?
How do production coding agents approach this problem?

Maintain a LEARNING_NOTES.md file documenting important concepts and architectural decisions as the project progresses.

Do not just provide code. Explain the reasoning behind the code.

8. Instructions for Codex / Claude Code

Act as a senior TypeScript engineer and an AI agent architecture mentor.

Your job is to help build this application while teaching me how the underlying architecture works.

Development Rules
Never implement the entire project in one attempt.
Work phase by phase.
Explain the architecture before implementation.
Explain important design decisions.
Keep the implementation simple initially.
Avoid introducing unnecessary dependencies.
Do not use existing agent frameworks.
Do not implement future-phase functionality prematurely.
Write tests for every meaningful component.
Update documentation as the project evolves.
Explain how to run and verify each implementation.
Wait for my approval before starting the next phase.
Required Workflow

For every phase:

Explain the objective.
Explain the concepts involved.
Propose the architecture.
Describe the execution flow.
Identify files to create or modify.
Implement the functionality.
Run tests.
Explain the implementation.
Provide practical experiments.
Document important learnings.
Wait for approval.

Do not silently make architectural assumptions.

If something is unclear, explain the options and recommend a simple approach.

9. Definition of Success

The project is successful when:

I can explain the architecture of a CLI coding agent.
I understand the difference between an LLM, agent runtime, coding agent, and harness.
I understand tool calling.
I understand the agent execution loop.
I understand context management.
I understand filesystem and terminal interaction.
I understand permissions and execution safety.
The application can inspect an existing codebase.
The application can create and modify files.
The application can execute and test code.
The application can use execution feedback to fix errors.
The architecture is modular and extensible.
10. First Task: Architecture Planning Only

Before writing any code, perform the following tasks:

Read and analyze this entire requirements document.
Explain the distinction between a coding agent, agent runtime, and agent harness.
Propose the overall system architecture.
Explain how the components interact.
Explain the execution flow of a coding task.
Propose the architecture for Phase 1 only.
Identify the dependencies required for Phase 1.
Identify the files required for Phase 1.
Create a step-by-step implementation plan.
Identify important concepts I should understand before implementation.

Important: Do not create files or write implementation code yet.

Wait for my approval before beginning Phase 1.

Final Principle

Build a coding agent from first principles using TypeScript.

The objective is to understand how modern coding agents work internally, how their harnesses operate, and how their individual components come together to create a reliable autonomous coding system.

Learn by building. Understand before abstracting. Implement before adopting frameworks.                 