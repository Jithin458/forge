import type {
    ToolDefinition,
    ToolCall
} from "../tools/types.js";

export interface Message {
    role: "user" | "assistant";
    content: string;
}

export interface GenerateOptions {
    messages: Message[];
    systemPrompt?: string;
    tools?: ToolDefinition[];
}

export interface GenerateResult {
    text: string;
    toolCalls: ToolCall[];
    continuation?: unknown;
}

export interface LLMProvider {

    readonly name: string;
    readonly model: string;

    stream(
        options: GenerateOptions
    ): AsyncIterable<string>;

    generate(
        options: GenerateOptions
    ): Promise<GenerateResult>;
}