import { lazy } from "react";
import { activeTools } from "./index.js";

const modules = import.meta.glob("../tools/**/index.jsx");

const lazyComponents = new Map();

for (const tool of activeTools) {
  const key = `../tools/${tool.component}/index.jsx`;
  const loader = modules[key];
  if (loader) {
    lazyComponents.set(tool.id, lazy(loader));
  }
}

export function getToolComponent(toolId) {
  return lazyComponents.get(toolId) || null;
}

export function getDiscoveredToolKeys() {
  return Object.keys(modules);
}
