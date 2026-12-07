import { describe, expect, it } from "vitest";
import { createInitialHistory, parseLocalCommand } from "../src/cli.js";

describe("CLI helpers", () => {
  it("creates a system-only initial history", () => {
    expect(createInitialHistory()).toEqual([
      { role: "system", content: "You are a helpful coding assistant." },
    ]);
  });

  it("parses slash commands", () => {
    expect(parseLocalCommand(" /HELP ")).toBe("help");
    expect(parseLocalCommand("/clear")).toBe("clear");
    expect(parseLocalCommand("/exit")).toBe("exit");
  });

  it("does not treat regular text as a local command", () => {
    expect(parseLocalCommand("hello")).toBeNull();
  });
});
