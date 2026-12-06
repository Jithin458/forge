#!/usr/bin/env node

import { Command } from "commander";
import { createProvider } from "./providers/index.js";

const program = new Command();

program
    .name("forge")
    .description("Provider-independent AI coding agent")
    .version("0.1.0")

    .argument("[prompt]", "Task for the coding agent")

    .option(
        "-p, --provider <provider>",
        "LLM provider",
        "gemini"
    )

    .action(async (prompt?: string, options = {}) => {

        console.log("\nFORGE v0.1.0");
        console.log("Your AI coding agent\n");

        console.log(`Workspace: ${process.cwd()}`);

        if (!prompt) {
            console.log("Interactive mode coming soon.");
            return;
        }

        try {
            const provider = createProvider(
                program.opts().provider
            );

            console.log(`Provider: ${provider.name}`);
            console.log(`Model: ${provider.model}\n`);

            const stream = provider.stream({
                messages: [
                    {
                        role: "user",
                        content: prompt
                    }
                ],
                systemPrompt: `
You are Forge, an AI coding assistant.
Provide accurate and concise technical answers.
You currently have no access to local files
or terminal commands.
Do not claim to perform actions you cannot execute.
                `.trim()
            });

            for await (const chunk of stream) {
                process.stdout.write(chunk);
            }

            process.stdout.write("\n\n");

        } catch (error) {
            console.error(
                "\nError:",
                error instanceof Error
                    ? error.message
                    : String(error)
            );

            process.exitCode = 1;
        }
    });

await program.parseAsync(process.argv);
