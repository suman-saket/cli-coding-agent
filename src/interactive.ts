import { stderr, stdin, stdout } from "node:process";
import { createInterface } from "node:readline/promises";
import type { AgentEvent } from "./agent/loop.ts";
import { runAgent } from "./agent/loop.ts";
import type { Message, Provider, Tool } from "./types.ts";

type InteractiveOptions = {
  provider: Provider;
  model: string;
  tools: Tool[];
  onEvent: (event: AgentEvent) => void;
};

export async function runInteractiveCli({
  provider,
  model,
  tools,
  onEvent,
}: InteractiveOptions): Promise<void> {
  const rl = createInterface({ input: stdin, output: stdout });
  const messages: Message[] = [];

  stdout.write("Interactive mode. Type /help for commands.\n\n");

  try {
    while (true) {
      const input = (await rl.question("you> ")).trim();
      const command = input.toLowerCase();

      if (command === "/exit") break;

      if (command === "/help") {
        stdout.write("/help  Show commands\n/clear Reset conversation\n/exit  Quit\n\n");
        continue;
      }

      if (command === "/clear") {
        messages.length = 0;
        stdout.write("Conversation cleared.\n\n");
        continue;
      }

      if (!input) continue;

      messages.push({ role: "user", content: input });

      try {
        await runAgent({ provider, model, tools, messages, onEvent });
        stdout.write("\n\n");
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        stderr.write(`\nAgent error: ${message}\n\n`);
      }
    }
  } finally {
    rl.close();
  }
}