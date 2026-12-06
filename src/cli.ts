#!/usr/bin/env node

import { Command } from "commander";

const program = new Command();

program
  .name("forge")
  .description("Provider-independent AI coding agent")
  .version("0.1.0")
  .argument("[prompt]", "Task for the coding agent")
  .action((prompt?: string) => {
    console.log("\nFORGE v0.1.0");
    console.log("Your AI coding agent\n");

    console.log(`Workspace: ${process.cwd()}`);

    if (prompt) {
      console.log(`Task: ${prompt}`);
    } else {
      console.log("Interactive mode coming soon.");
    }
  });

program.parse(process.argv);
