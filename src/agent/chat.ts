
import type { LLMProvider } from "../providers/types.js";
import { Conversation } from "../session/conversation.js";
import { SYSTEM_PROMPT } from "./prompts.js";

export class ChatEngine {

    private conversation = new Conversation();

    constructor(
        private readonly provider: LLMProvider
    ) {}

    async send(
        prompt: string,
        onChunk: (chunk: string) => void
    ): Promise<string> {

        this.conversation.addUserMessage(prompt);

        let response = "";

        try {
            const stream = this.provider.stream({
                messages: this.conversation.getMessages(),
                systemPrompt: SYSTEM_PROMPT
            });

            for await (const chunk of stream) {
                response += chunk;
                onChunk(chunk);
            }

            if (!response.trim()) {
                throw new Error("Empty model response.");
            }

            this.conversation.addAssistantMessage(
                response
            );

            return response;

        } catch (error) {

            this.conversation.removeLastMessage();

            throw error;
        }
    }

    clear(): void {
        this.conversation.clear();
    }

    get messageCount(): number {
        return this.conversation.size;
    }
}
