export interface ToolDefinition {
    name: string;
    description: string;
    parameters: Record<string, unknown>;
}

export interface ToolCall {
    id?: string;
    name: string;
    arguments: Record<string, unknown>;
}

export interface ToolResult {
    success: boolean;
    data?: unknown;
    error?: string;
}

export interface Tool extends ToolDefinition {
    execute(
        args: Record<string, unknown>
    ): Promise<ToolResult>;
}