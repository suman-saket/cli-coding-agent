import { describe, expect, it, vi } from "vitest";

vi.mock("openai", () => ({
  default: class MockOpenAI {
    chat = {
      completions: {
        create: vi.fn().mockResolvedValue({
          choices: [{ message: { content: "Mock response" } }],
        }),
      },
    };
  },
}));

import { OpenAiLlmClient } from "../src/llm/client.js";

describe("OpenAiLlmClient", () => {
  it("returns assistant text", async () => {
    const client = new OpenAiLlmClient({
      apiKey: "test-key",
      model: "test-model",
    });

    await expect(client.respond([
      { role: "system", content: "Be concise" },
      { role: "user", content: "Hello" },
    ])).resolves.toBe("Mock response");
  });
});
