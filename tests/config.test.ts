import { describe, expect, it } from "vitest";
import { loadConfig } from "../src/config.js";

describe("loadConfig", () => {
  it("loads API key and model", () => {
    expect(loadConfig({
      GROQ_API_KEY: "test-key",
      OPENAI_MODEL: "test-model",
    })).toEqual({ apiKey: "test-key", model: "test-model" });
  });

  it("uses the default model", () => {
    expect(loadConfig({ GROQ_API_KEY: "test-key" }).model).toBe("openai/gpt-oss-20b");
  });

  it("rejects missing API keys", () => {
    expect(() => loadConfig({})).toThrow("GROQ_API_KEY is required");
  });
});
