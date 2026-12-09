import { GoogleGenAI } from "@google/genai";

import type {
    LLMProvider,
    GenerateOptions,
    GenerateResult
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

    private formatMessages(options: GenerateOptions) {

        return options.messages.map(message => ({
            role: message.role === "assistant"
                ? "model"
                : "user",

            parts: [
                { text: message.content }
            ]
        }));
    }

    async *stream(
        options: GenerateOptions
    ): AsyncGenerator<string> {

        const response =
            await this.client.models.generateContentStream({
                model: this.model,
                contents: this.formatMessages(options),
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

    async generate(
        options: GenerateOptions
    ): Promise<GenerateResult> {

        const response =
            await this.client.models.generateContent({

                model: this.model,

                contents: this.formatMessages(options),

                config: {
                    systemInstruction: options.systemPrompt,

                    tools: options.tools?.length
                        ? [{
                            functionDeclarations:
                                options.tools.map(tool => ({
                                    name: tool.name,
                                    description: tool.description,
                                    parametersJsonSchema:
                                        tool.parameters
                                }))
                        }]
                        : undefined
                }
            });

        return {
            text: response.text ?? "",

            toolCalls: (response.functionCalls ?? [])
                .map(call => ({
                    id: call.id,
                    name: call.name ?? "",
                    arguments: call.args ?? {}
                })),

            continuation: response.candidates?.[0]?.content
        };
    }
}