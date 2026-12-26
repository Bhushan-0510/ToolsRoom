import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { categories } from "../src/registry/categories.js";
import { tools } from "../src/registry/tools.js";
import { validateRegistry } from "../src/registry/validate.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const toolsRoot = path.join(rootDir, "src", "tools");

const { valid, errors } = validateRegistry(tools, categories);
const allErrors = [...errors];

for (const tool of tools) {
  if (typeof tool.component === "string" && tool.component.trim()) {
    const filePath = path.join(toolsRoot, tool.component, "index.jsx");
    if (!fs.existsSync(filePath)) {
      allErrors.push(`${tool.id || "(unknown)"}: missing component file at src/tools/${tool.component}/index.jsx`);
    }
  }
}

const registeredComponents = new Set(tools.map((t) => t.component));
const warnings = [];

if (fs.existsSync(toolsRoot)) {
  for (const catEntry of fs.readdirSync(toolsRoot, { withFileTypes: true })) {
    if (!catEntry.isDirectory()) continue;
    const catDir = path.join(toolsRoot, catEntry.name);
    for (const toolEntry of fs.readdirSync(catDir, { withFileTypes: true })) {
      if (!toolEntry.isDirectory()) continue;
      const rel = `${catEntry.name}/${toolEntry.name}`;
      if (!registeredComponents.has(rel)) {
        warnings.push(`Unregistered tool folder found: src/tools/${rel}`);
      }
    }
  }
}

for (const w of warnings) {
  console.warn(`[validate-tools] WARNING: ${w}`);
}

if (allErrors.length > 0) {
  console.error("[validate-tools] FAILED:");
  for (const err of allErrors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `[validate-tools] OK: ${valid.length} valid entries (${valid.filter((t) => t.isActive).length} active), ${warnings.length} warnings.`
);
