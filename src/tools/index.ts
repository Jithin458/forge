import { ToolRegistry } from "./registry.js";

import {
    getWorkspace,
    getSystemInfo
} from "./system.js";

export function createToolRegistry(): ToolRegistry {

    const registry = new ToolRegistry();

    registry.register(getWorkspace);
    registry.register(getSystemInfo);

    return registry;
}