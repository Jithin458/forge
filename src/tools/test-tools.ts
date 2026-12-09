import { createProvider } from "../providers/index.js";
import { createToolRegistry } from "./index.js";

async function main() {

    const provider = createProvider("gemini");

    const registry = createToolRegistry();

    console.log("Registered tools:", registry.size);

    const result = await provider.generate({

        messages: [
            {
                role: "user",
                content: "Use your tools to find my current working directory and operating system."
            }
        ],

        systemPrompt:
            "Use the available tools to retrieve actual system information. Do not guess.",

        tools: registry.getDefinitions()
    });

    console.log("\nModel response:", result.text);

    console.log("\nTool calls:", result.toolCalls);

    for (const call of result.toolCalls) {

        console.log(`\nExecuting: ${call.name}`);

        const output = await registry.execute(call);

        console.log("Result:", output);
    }
}

main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});