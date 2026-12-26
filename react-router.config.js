import { categories } from "./src/registry/categories.js";
import { tools } from "./src/registry/tools.js";
import { validateRegistry } from "./src/registry/validate.js";

export default {
  appDirectory: "src",
  ssr: false,
  async prerender() {
    const { valid } = validateRegistry(tools, categories);
    const staticRoutes = ["/", "/tools", "/about", "/privacy", "/contact", "/404"];
    const categoryRoutes = categories.map((c) => `/category/${c.id}`);
    const toolRoutes = valid
      .filter((t) => t.isActive)
      .map((t) => t.route);
    return [...staticRoutes, ...categoryRoutes, ...toolRoutes];
  },
};
