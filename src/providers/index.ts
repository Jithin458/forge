
import { GeminiProvider } from "./gemini.js";
import type { LLMProvider } from "./types.js";

export function createProvider(
    provider: string = "gemini"
): LLMProvider {

    switch (provider) {

        case "gemini": {
            const apiKey = process.env.GEMINI_API_KEY;
            const model = process.env.GEMINI_MODEL
                || "gemini-3.8-flash";

            if (!apiKey) {
                throw new Error(
                    "GEMINI_API_KEY is not configured."
                );
            }

            return new GeminiProvider(apiKey, model);
        }

        default:
            throw new Error(
                `Unsupported provider: ${provider}`
            );
    }
}
