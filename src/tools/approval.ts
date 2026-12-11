import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline/promises";

export async function requestApproval(action: string): Promise<boolean> {
  const prompt = createInterface({ input: stdin, output: stdout });

  try {
    const answer = await prompt.question(`\n${action}\n\nAllow? [y/N] `);
    return answer.trim().toLowerCase() === "y";
  } finally {
    prompt.close();
  }
}
