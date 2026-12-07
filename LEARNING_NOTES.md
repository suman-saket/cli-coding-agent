# Learning Notes

## Phase 1: CLI and LLM Integration

### LLM
An LLM generates text for supplied messages. The API call belongs behind a small client so the rest of the application does not depend directly on SDK details.

### Conversation context
Phase 1 keeps the system message plus user and assistant turns in a typed array in memory. `/clear` replaces this array with a fresh system-only history.

### CLI
The CLI owns terminal input/output and local slash commands. Slash commands are handled before the message reaches the model.

### Agent versus runtime
This phase is a chatbot. It has no tool registry and no repeated Think-Act-Observe loop, so it is not yet an autonomous coding agent.

### API error handling
The LLM client translates SDK/network failures into a small application error. The CLI removes a failed user turn and keeps the program running for recoverable errors.

### Security
The API key is read from environment variables and should never be committed. `.env` is excluded by `.gitignore`.
