#!/usr/bin/env node

import { Command } from "commander";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

import { createProvider } from "./providers/index.js";
import { ChatEngine } from "./agent/chat.js";

const program = new Command();

function printHelp(): void {
    console.log(`
Available commands:

  /help      Show available commands
  /clear     Clear conversation history
  /history   Show message count
  /exit      Exit Forge
    `);
}

async function sendMessage(
    chat: ChatEngine,
    prompt: string
): Promise<void> {

    try {
        await chat.send(prompt, chunk => {
            stdout.write(chunk);
        });

        stdout.write("\n\n");

    } catch (error) {
        console.error(
            "\nError:",
            error instanceof Error
                ? error.message
                : String(error)
        );

        throw error;
    }
}

async function interactiveMode(
    chat: ChatEngine
): Promise<void> {

    const rl = createInterface({
        input: stdin,
        output: stdout
    });

    let closed = false;

    rl.on("close", () => {
        closed = true;
    });

    console.log("Interactive mode");
    console.log("Type /help for commands.\n");

    try {
        while (!closed) {

            const input = await rl.question("❯ ");
            const prompt = input.trim();

            if (!prompt) continue;

            switch (prompt) {

                case "/exit":
                    console.log("Goodbye!");
                    return;

                case "/help":
                    printHelp();
                    continue;

                case "/clear":
                    chat.clear();
                    console.log("Conversation cleared.\n");
                    continue;

                case "/history":
                    console.log(
                        `Conversation contains ${chat.messageCount} messages.\n`
                    );
                    continue;
            }

            try {
                await sendMessage(chat, prompt);
            } catch {
                // Keep the interactive session alive.
            }
        }

    } catch (error) {
        if (!closed) throw error;

    } finally {
        rl.close();
    }
}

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
    .action(async (
        prompt: string | undefined,
        options: { provider: string }
    ) => {

        console.log("\nFORGE v0.1.0");
        console.log("Your AI coding agent\n");
        console.log(`Workspace: ${process.cwd()}`);

        try {
            const provider = createProvider(
                options.provider
            );

            const chat = new ChatEngine(provider);

            console.log(`Provider: ${provider.name}`);
            console.log(`Model: ${provider.model}\n`);

            if (prompt) {
                try {
                    await sendMessage(chat, prompt);
                } catch {
                    process.exitCode = 1;
                }
            } else {
                await interactiveMode(chat);
            }

        } catch (error) {
            console.error(
                "Error:",
                error instanceof Error
                    ? error.message
                    : String(error)
            );

            process.exitCode = 1;
        }
    });

await program.parseAsync(process.argv);
