import type { Message } from "../providers/types.js";

export class Conversation {

    private messages: Message[] = [];

    addUserMessage(content: string): void {
        this.messages.push({
            role: "user",
            content
        });
    }

    addAssistantMessage(content: string): void {
        this.messages.push({
            role: "assistant",
            content
        });
    }

    getMessages(): Message[] {
        return this.messages.map(message => ({
            ...message
        }));
    }

    removeLastMessage(): void {
        this.messages.pop();
    }

    clear(): void {
        this.messages = [];
    }

    get size(): number {
        return this.messages.length;
    }
}