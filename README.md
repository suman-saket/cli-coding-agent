# My Coding Agent

A from-scratch educational CLI coding agent built in TypeScript and Node.js.

## Phase 1

Phase 1 provides:

- An interactive terminal chatbot
- Conversation history in memory
- OpenAI API integration
- `/help`, `/clear`, and `/exit` commands
- Strict TypeScript, Zod configuration, and Vitest tests

It does not yet provide tools or an agent execution loop.

## Setup

Requirements:

- Node.js 20 or newer
- npm
- An Groq API key

```powershell
npm install
Copy-Item .env.example .env
```

Edit `.env` and set `GROQ_API_KEY`. Optionally set `OPENAI_MODEL`.

## Run

```powershell
npm run dev
```

For a built executable:

```powershell
npm run build
npm start
```

## Test

```powershell
npm test
npm run build
```
