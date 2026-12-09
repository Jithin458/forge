import type {
    Tool,
    ToolDefinition,
    ToolCall,
    ToolResult
} from "./types.js";

export class ToolRegistry {

    private tools = new Map<string, Tool>();

    register(tool: Tool): void {

        if (this.tools.has(tool.name)) {
            throw new Error(
                `Tool already registered: ${tool.name}`
            );
        }

        this.tools.set(tool.name, tool);
    }

    getDefinitions(): ToolDefinition[] {

        return Array.from(this.tools.values()).map(tool => ({
            name: tool.name,
            description: tool.description,
            parameters: tool.parameters
        }));
    }

    async execute(call: ToolCall): Promise<ToolResult> {

        const tool = this.tools.get(call.name);

        if (!tool) {
            return {
                success: false,
                error: `Unknown tool: ${call.name}`
            };
        }

        try {
            return await tool.execute(call.arguments);

        } catch (error) {
            return {
                success: false,
                error: error instanceof Error
                    ? error.message
                    : String(error)
            };
        }
    }

    get size(): number {
        return this.tools.size;
    }
}