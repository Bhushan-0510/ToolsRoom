import { Link } from "react-router";
import { activeTools } from "../registry/index.js";
import { siteConfig } from "../site.config.js";

export function meta() {
  return [
    { title: `All Tools — ${siteConfig.brandName}` },
    { name: "description", content: `Browse all browser-based utilities on ${siteConfig.brandName}.` },
  ];
}

export default function ToolsRoute() {
  return (
    <main id="main-content" className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-extrabold">All Tools</h1>
      <ul className="mt-6 space-y-3">
        {activeTools.map((t) => (
          <li key={t.id}>
            <Link to={t.route} className="font-semibold text-primary underline">
              {t.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
