import { siteConfig } from "../site.config.js";

export function meta() {
  return [
    { title: `About — ${siteConfig.brandName}` },
    { name: "description", content: `About ${siteConfig.brandName} and its local-first design.` },
  ];
}

export default function AboutRoute() {
  return (
    <main id="main-content" className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-extrabold">About {siteConfig.brandName}</h1>
      <p className="mt-4 max-w-2xl text-muted">
        {siteConfig.brandName} is a collection of fast, browser-based utilities designed to run entirely on your device.
      </p>
    </main>
  );
}
