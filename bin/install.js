#!/usr/bin/env node

const fs = require("fs");
const os = require("os");
const path = require("path");

const args = process.argv.slice(2);
const pathIndex = args.indexOf("--path");
const targetRoot =
  pathIndex >= 0 && args[pathIndex + 1]
    ? path.resolve(args[pathIndex + 1])
    : path.join(os.homedir(), ".codex", "skills");

const packageRoot = path.resolve(__dirname, "..");
const source = path.join(packageRoot, "agnes-ai-media");
const target = path.join(targetRoot, "agnes-ai-media");

if (!fs.existsSync(source)) {
  console.error(`Skill source not found: ${source}`);
  process.exit(1);
}

fs.mkdirSync(targetRoot, { recursive: true });
fs.rmSync(target, { recursive: true, force: true });
fs.cpSync(source, target, { recursive: true });

console.log(`Installed agnes-ai-media skill to ${target}`);
console.log("Invoke it with: Use $agnes-ai-media to create an image or video with Agnes AI.");
