import "dotenv/config";
import { z } from "zod";
import { AgentError } from "./types/index.js";

const environmentSchema = z.object({
  GROQ_API_KEY: z.string().trim().optional(),
  GROQ_MODEL: z.string().trim().min(1).default("openai/gpt-oss-20b"),
});

export interface AppConfig {
  apiKey: string;
  model: string;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const apiKey = typeof env.GROQ_API_KEY === "string" ? env.GROQ_API_KEY.trim() : "";
  if (!apiKey) {
    throw new AgentError("Invalid configuration: GROQ_API_KEY is required");
  }

  const result = environmentSchema.safeParse(env);

  if (!result.success) {
    const message = result.error.issues
      .map((issue) => issue.message)
      .join("; ");
    throw new AgentError(`Invalid configuration: ${message}`);
  }

  return {
    apiKey,
    model: result.data.GROQ_MODEL,
  };
}
