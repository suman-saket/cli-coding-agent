import { config } from "dotenv";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { getProvider } from "./providers/index.ts";
import type { AgentEvent } from "./agent/loop.ts";
import { runAgent } from "./agent/loop.ts";
import { runInteractiveCli } from "./interactive.ts";
import type { Message } from "./types.ts";
import { tools } from "./tools/index.ts";
// load the .env next to the code, so mypi works from any folder
config({
  path: fileURLToPath(new URL("../.env", import.meta.url)),
  quiet: true,
});

const { values } = parseArgs({
  options: {
    prompt: { type: "string", short: "p" },
    provider: { type: "string", default: "groq" },
    model: { type: "string" },
  },
});

const provider = getProvider(values.provider);
const model = values.model ?? provider.defaultModel;
 
function handleAgentEvent(event: AgentEvent): void {
  if (event.type === "text") process.stdout.write(event.delta);
  else if (event.type === "tool_start") console.log(`\n ${event.call.name}`);
  else if (event.type === "tool_end") {
    const lines = event.result.split("\n").length;
    console.log(`\n ${event.isError ? event.result : lines}`);
  } else if (event.type === "turn_end") {
    const { usage, stopReason } = event.message;
    console.log(
      `\n\n  ${provider.name} ... ${model} ... ${usage.input} ... ${usage.output} ... ${stopReason}`,
    );
  }
}

if (values.prompt !== undefined) {
  const messages: Message[] = [{ role: "user", content: values.prompt }];
  await runAgent({ provider, model, tools, messages, onEvent: handleAgentEvent });
} else {
  await runInteractiveCli({
    provider,
    model,
    tools,
    onEvent: handleAgentEvent,
  });
}


