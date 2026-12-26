import { categories, categoryById, taskChips } from "./categories.js";
import { tools as rawTools } from "./tools.js";
import { validateRegistry } from "./validate.js";

const { valid, errors } = validateRegistry(rawTools, categories);

if (errors.length > 0 && import.meta.env?.DEV) {
  console.warn("[registry] Invalid tool entries skipped:", errors);
}

export const activeTools = valid.filter((t) => t.isActive);
export const toolById = Object.fromEntries(activeTools.map((t) => [t.id, t]));

export function getToolsByCategory(categoryId) {
  return activeTools.filter((t) => t.category === categoryId);
}

export function getRelatedTools(tool, limit = 3) {
  return activeTools
    .filter((t) => t.category === tool.category && t.id !== tool.id)
    .slice(0, limit);
}

export { categories, categoryById, taskChips };
