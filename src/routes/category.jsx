import { Link, useParams } from "react-router";
import { categoryById, getToolsByCategory } from "../registry/index.js";
import { siteConfig } from "../site.config.js";
import NotFound from "./not-found.jsx";

export function meta({ params }) {
  const cat = categoryById[params.id];
  if (!cat) {
    return [
      { title: `Not Found — ${siteConfig.brandName}` },
      { name: "robots", content: "noindex" },
    ];
  }
  return [
    { title: `${cat.name} Tools — ${siteConfig.brandName}` },
    { name: "description", content: cat.description },
  ];
}

export default function CategoryRoute() {
  const { id } = useParams();
  const cat = categoryById[id];
  if (!cat) return <NotFound />;
  const items = getToolsByCategory(id);
  return (
    <main id="main-content" className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-extrabold">{cat.name}</h1>
      <p className="mt-2 text-muted">{cat.description}</p>
      <ul className="mt-6 space-y-3">
        {items.map((t) => (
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
