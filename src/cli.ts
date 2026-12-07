import chalk from "chalk";
import * as readline from "node:readline/promises";
import type { LlmClient } from "./llm/client.js";
import type { ConversationMessage } from "./types/index.js";

const SYSTEM_PROMPT = "You are a helpful coding assistant.";

export function createInitialHistory(): ConversationMessage[] {
  return [{ role: "system", content: SYSTEM_PROMPT }];
}

export type LocalCommand = "help" | "clear" | "exit" | null;

export function parseLocalCommand(input: string): LocalCommand {
  switch (input.trim().toLowerCase()) {
    case "/help":
      return "help";
    case "/clear":
      return "clear";
    case "/exit":
      return "exit";
    default:
      return null;
  }
}

export async function startCli(client: LlmClient): Promise<void> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  let history = createInitialHistory();

  process.stdout.write(chalk.bold("My Coding Agent") + "\n");
  process.stdout.write("Type /help for commands or /exit to quit.\n\n");

  while (true) {
    const input = await rl.question(chalk.green("you> "));
    const command = parseLocalCommand(input);

    if (command === "exit") {
      break;
    }

    if (command === "help") {
      process.stdout.write("/help  Show commands\n/clear Reset conversation history\n/exit  Quit\n\n");
      continue;
    }

    if (command === "clear") {
      history = createInitialHistory();
      process.stdout.write("Conversation cleared.\n\n");
      continue;
    }

    const trimmed = input.trim();
    if (!trimmed) {
      continue;
    }

    history.push({ role: "user", content: trimmed });

    try {
      const response = await client.respond(history);
      history.push({ role: "assistant", content: response });
      process.stdout.write(chalk.cyan("assistant> ") + response + "\n\n");
    } catch (error) {
      history.pop();
      const message = error instanceof Error ? error.message : "Unknown error";
      process.stderr.write(chalk.red(`Error: ${message}\n\n`));
    }
  }

  rl.close();
}
