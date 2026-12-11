import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { Tool } from "../types.ts";
import { requestApproval } from "./approval.ts";

export const editTool: Tool = {
  name: "edit",
  description:
    "Replace one unique exact text snippet in a UTF-8 file. Fails if the snippet is missing or appears more than once.",
  parameters: {
    type: "object",
    properties: {
      path: { type: "string", description: "Path to the file to edit" },
      oldText: { type: "string", description: "Exact existing text to replace" },
      newText: { type: "string", description: "Replacement text" },
    },
    required: ["path", "oldText", "newText"],
  },
  async execute(args) {
    if (typeof args.path !== "string" || args.path.length === 0) {
      throw new Error("path must be a non-empty string");
    }
    if (typeof args.oldText !== "string" || args.oldText.length === 0) {
      throw new Error("oldText must be a non-empty string");
    }
    if (typeof args.newText !== "string") {
      throw new Error("newText must be a string");
    }

    const target = resolve(process.cwd(), args.path);
    const current = await readFile(target, "utf8");
    const firstMatch = current.indexOf(args.oldText);

    if (firstMatch === -1) {
      throw new Error(`The requested text was not found in ${target}`);
    }
    if (firstMatch !== current.lastIndexOf(args.oldText)) {
      throw new Error(`The requested text appears more than once in ${target}`);
    }

    const updated =
      current.slice(0, firstMatch) +
      args.newText +
      current.slice(firstMatch + args.oldText.length);
    const approved = await requestApproval(
      `Agent wants to edit ${target}.\n\nReplace:\n${args.oldText}\n\nWith:\n${args.newText}`,
    );
    if (!approved) return "User denied the file edit. The file was not changed.";

    await writeFile(target, updated, "utf8");
    return `Updated ${target}`;
  },
};
