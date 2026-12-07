#!/usr/bin/env node

import chalk from "chalk";
import { startCli } from "./cli.js";
import { loadConfig } from "./config.js";
import { OpenAiLlmClient } from "./llm/client.js";

async function main(): Promise<void> {
  const config = loadConfig();
  const client = new OpenAiLlmClient(config);
  await startCli(client);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "Unknown startup error";
  process.stderr.write(chalk.red(`Error: ${message}\n`));
  process.exitCode = 1;
});
