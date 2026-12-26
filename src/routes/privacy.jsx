import { siteConfig } from "../site.config.js";

export function meta() {
  return [
    { title: `Privacy — ${siteConfig.brandName}` },
    { name: "description", content: `Privacy commitments for ${siteConfig.brandName}.` },
  ];
}

export default function PrivacyRoute() {
  return (
    <main id="main-content" className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-extrabold">Privacy</h1>
      <p className="mt-4 max-w-2xl text-muted">
        All calculations and file processing happen locally in your browser. There are no analytics, trackers, or uploads.
      </p>
    </main>
  );
}
