
export interface Message {
    role: "user" | "assistant";
    content: string;
}

export interface GenerateOptions {
    messages: Message[];
    systemPrompt?: string;
}

export interface LLMProvider {
    readonly name: string;
    readonly model: string;

    stream(
        options: GenerateOptions
    ): AsyncIterable<string>;
}
