import OpenAI from "openai";
import type { AppConfig } from "../config.js";
import { AgentError, type ConversationMessage } from "../types/index.js";

export interface LlmClient {
  respond(messages: ConversationMessage[]): Promise<string>;
}

export class OpenAiLlmClient implements LlmClient {
  private readonly client: OpenAI;

  constructor(private readonly config: AppConfig) {
    this.client = new OpenAI({ apiKey: config.apiKey,baseURL: "https://api.groq.com/openai/v1"  });
  }

  async respond(messages: ConversationMessage[]): Promise<string> {
    try {
      const response = await this.client.chat.completions.create({
        model: this.config.model,
        messages: messages.map((message) => ({
          role: message.role,
          content: message.content,
        })),
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new AgentError("The model returned an empty response");
      }

      return content;
    } catch (error) {
      if (error instanceof AgentError) {
        throw error;
      }

      const message = error instanceof Error ? error.message : "Unknown API error";
      throw new AgentError(`OpenAI request failed: ${message}`, error);
    }
  }
}
