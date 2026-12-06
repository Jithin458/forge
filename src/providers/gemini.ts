
import { GoogleGenAI } from "@google/genai";

import type {
    LLMProvider,
    GenerateOptions
} from "./types.js";

export class GeminiProvider implements LLMProvider {

    readonly name = "gemini";
    readonly model: string;

    private client: GoogleGenAI;

    constructor(apiKey: string, model: string) {
        this.model = model;

        this.client = new GoogleGenAI({
            apiKey
        });
    }

    async *stream(
        options: GenerateOptions
    ): AsyncGenerator<string> {

        const contents = options.messages.map(message => ({
            role: message.role === "assistant"
                ? "model"
                : "user",

            parts: [
                { text: message.content }
            ]
        }));

        const response =
            await this.client.models.generateContentStream({
                model: this.model,
                contents,
                config: {
                    systemInstruction: options.systemPrompt
                }
            });

        for await (const chunk of response) {
            if (chunk.text) {
                yield chunk.text;
            }
        }
    }
}
