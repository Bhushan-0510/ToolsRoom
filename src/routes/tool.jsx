import { createElement, Suspense } from "react";
import { useParams } from "react-router";
import { useHydrated } from "../hooks/useHydrated.js";
import { toolById } from "../registry/index.js";
import { getToolComponent } from "../registry/loaders.js";
import { siteConfig } from "../site.config.js";
import NotFound from "./not-found.jsx";

export function meta({ params }) {
  const tool = toolById[params.id];
  if (!tool) {
    return [
      { title: `Not Found — ${siteConfig.brandName}` },
      { name: "robots", content: "noindex" },
    ];
  }
  return [
    { title: `${tool.seo.title} | ${siteConfig.brandName}` },
    { name: "description", content: tool.seo.description },
  ];
}

export default function ToolRoute() {
  const { id } = useParams();
  const tool = toolById[id];
  const hydrated = useHydrated();

  if (!tool) return <NotFound />;
  const ToolComponent = getToolComponent(tool.id);

  return (
    <main id="main-content" className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-extrabold">{tool.name}</h1>
      <p className="mt-2 text-muted">{tool.description}</p>
      <div className="mt-8">
        {hydrated && ToolComponent ? (
          <Suspense fallback={<div className="h-48 animate-pulse rounded-[20px] bg-surface" />}>
            {createElement(ToolComponent)}
          </Suspense>
        ) : (
          <div className="h-48 rounded-[20px] border-[1.5px] border-line bg-surface p-6 text-muted">
            Loading tool workspace…
          </div>
        )}
      </div>
    </main>
  );
}
