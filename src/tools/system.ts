import os from "node:os";
import type { Tool } from "./types.js";

export const getWorkspace: Tool = {

    name: "get_workspace",

    description:
        "Get the current working directory of the user.",

    parameters: {
        type: "object",
        properties: {},
        required: []
    },

    async execute() {
        return {
            success: true,
            data: {
                directory: process.cwd()
            }
        };
    }
};

export const getSystemInfo: Tool = {

    name: "get_system_info",

    description:
        "Get the operating system, architecture and Node.js version.",

    parameters: {
        type: "object",
        properties: {},
        required: []
    },

    async execute() {
        return {
            success: true,
            data: {
                platform: os.platform(),
                architecture: os.arch(),
                nodeVersion: process.version
            }
        };
    }
};