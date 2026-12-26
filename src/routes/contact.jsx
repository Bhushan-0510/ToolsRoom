import { siteConfig } from "../site.config.js";

export function meta() {
  return [
    { title: `Contact — ${siteConfig.brandName}` },
    { name: "description", content: `Contact ${siteConfig.brandName}.` },
  ];
}

export default function ContactRoute() {
  return (
    <main id="main-content" className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-extrabold">Contact</h1>
      <p className="mt-4 max-w-2xl text-muted">
        Questions or bug reports can be shared via our repository.
      </p>
    </main>
  );
}
