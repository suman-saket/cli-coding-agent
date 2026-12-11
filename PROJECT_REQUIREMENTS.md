# CLI Coding Agent: Features and Roadmap

This document records the features currently implemented in this project and the work planned to grow it into a safer, more capable coding agent.

## Available now

- [x] Accept a prompt with `-p` / `--prompt`.
- [x] Select a provider and model with `--provider` and `--model`.
- [x] Load environment variables from the project's `.env` file.
- [x] Use Groq through an OpenAI-compatible API adapter by default.
- [x] Stream model text to the terminal.
- [x] Run a model/tool execution loop, with a default maximum of 20 model turns.
- [x] Let the model request registered tools; the application executes the requested tool and returns its result to the model.
- [x] Ask for approval before running Bash commands.
- [x] List files and directories with `ls`.
- [x] Read text files with `read`.
- [x] Create new text files with `create` without overwriting existing files, after user approval.
- [x] Edit a file with `edit` by replacing one unique exact text snippet, after user approval.
- [x] Search file contents with `grep`.
- [x] Find files and directories with `find`.
- [x] Inspect file metadata with `stat`.
- [x] Run Bash commands with `bash`, including a timeout and output truncation.
- [x] Report tool errors back into the conversation.
- [x] Use TypeScript types for messages, provider interfaces, tools, and agent events.

## Known gaps

- [ ] Evals are not set up yet; they are planned for later.
- [ ] Filesystem tools accept paths available to the current operating-system user; there is no configurable access policy.
- [ ] The CLI handles one prompt per run; there is no interactive conversation or slash commands.
- [ ] Conversation history is only held in memory for the current run.
- [ ] There is no context-size budget, history trimming, or summarization.
- [ ] No project-specific system prompt is configured by the CLI.
- [ ] Anthropic adapter code exists, but Anthropic is not currently enabled in the provider registry.
- [ ] Configuration validation and user-facing setup guidance could be improved.
- [ ] There is no dedicated tool for running tests/builds and returning structured validation results.

## Planned roadmap

### 1. Evals and reliability (later)

- [ ] Add eval scenarios for common coding tasks and tool-use behavior.
- [ ] Review failures and improve the agent based on eval results.
- [ ] Validate required configuration and improve actionable error messages.

**Goal:** Measure how well the complete agent handles realistic tasks.

### 2. User-controlled access and permissions

- [ ] Make the selected project path clear to the user and agent.
- [ ] Let users explicitly choose or grant access to additional paths when needed.
- [ ] Decide whether to ask before accessing paths beyond the selected project.
- [x] Ask for user confirmation before running Bash commands and changing files.
- [ ] Return clear errors when an operation is denied.

**Goal:** Let the agent work on paths the user chooses, while making consequential actions visible.

### 3. File editing

- [x] Add dedicated `create`, `read`, and `edit` tools.
- [x] Require approval before creating or editing a file.
- [ ] Add eval scenarios for successful edits and common failure cases.

**Goal:** Let the agent edit code through explicit tools rather than relying on arbitrary shell commands.

### 4. Code validation

- [ ] Add a controlled way to run project tests and builds.
- [ ] Return command output and exit status to the model.
- [ ] Require approval where appropriate and enforce time/output limits.

**Goal:** Let the agent use test/build feedback to diagnose and improve its changes.

### 5. Interactive CLI

- [ ] Support a continuing conversation in one process.
- [ ] Add local commands such as `/help`, `/clear`, and `/exit`.
- [ ] Handle cancellation and shutdown cleanly.

**Goal:** Make the agent convenient to use for multi-turn work.

### 6. Context management and memory

- [ ] Separate conversation/context handling from the agent loop.
- [ ] Preserve the relationship between assistant tool calls and tool results.
- [ ] Add a context budget and a strategy for trimming or summarizing older turns.
- [ ] Gather relevant project context without sending the entire codebase to the model.
- [ ] Later, optionally save and resume conversations.
- [ ] Later, add user-controlled persistent project memory, with ways to inspect and delete saved information.

**Goal:** Keep useful context for longer tasks while controlling token usage and what is retained.

### 7. Configuration and provider improvements

- [ ] Make provider and model configuration consistent and clearly documented.
- [ ] Enable and test additional providers when desired.
- [ ] Improve usage reporting and operational logging.

**Goal:** Make model selection easier to configure and provider support easier to extend.

### 8. Advanced capabilities

- [ ] Add planning for larger multi-step tasks.
- [ ] Add Git status and diff tools.
- [ ] Consider parallel tool calls, MCP integration, and sub-agents only after the core loop, context handling, and permissions are reliable.

**Goal:** Extend capability without making the core agent harder to understand or control.

## Suggested implementation order

1. User-controlled access and permissions.
2. Code validation.
3. Interactive CLI.
4. Context management, then persistence.
5. Evals and provider/advanced capabilities.
