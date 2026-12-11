import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { Tool } from "../types.ts";
import { requestApproval } from "./approval.ts";

export const createTool: Tool = {
  name: "create",
  description: "Create a new UTF-8 text file. Fails if the file already exists.",
  parameters: {
    type: "object",
    properties: {
      path: { type: "string", description: "Path for the new file" },
      content: { type: "string", description: "Text content to write into the file" },
    },
    required: ["path", "content"],
  },
  async execute(args) {
    if (typeof args.path !== "string" || args.path.length === 0) {
      throw new Error("path must be a non-empty string");
    }
    if (typeof args.content !== "string") {
      throw new Error("content must be a string");
    }

    const target = resolve(process.cwd(), args.path);
    const approved = await requestApproval(
      `Agent wants to create ${target} with this content:\n\n${args.content}`,
    );
    if (!approved) return "User denied file creation. The file was not created.";

    await writeFile(target, args.content, { encoding: "utf8", flag: "wx" });
    return `Created ${target}`;
  },
};
