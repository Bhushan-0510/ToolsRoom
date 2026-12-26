import { Link } from "react-router";
import { activeTools, categories } from "../registry/index.js";
import { siteConfig } from "../site.config.js";

export function meta() {
  return [
    { title: `${siteConfig.brandName} — ${siteConfig.tagline}` },
    { name: "description", content: siteConfig.description },
  ];
}

export default function Home() {
  return (
    <main id="main-content" className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-extrabold">{siteConfig.brandName}</h1>
      <p className="mt-2 text-lg text-muted">{siteConfig.tagline}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {categories.map((c) => (
          <Link key={c.id} to={`/category/${c.id}`} className="rounded-[20px] border-[1.5px] border-line bg-surface p-5">
            <h2 className="font-display text-xl font-bold">{c.name}</h2>
            <p className="mt-1 text-sm text-muted">{c.description}</p>
          </Link>
        ))}
      </div>
      <div className="mt-8">
        <h2 className="font-display text-2xl font-bold">Tools</h2>
        <ul className="mt-3 space-y-2">
          {activeTools.map((t) => (
            <li key={t.id}>
              <Link to={t.route} className="font-semibold text-primary underline">
                {t.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
