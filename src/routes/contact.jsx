import { siteConfig } from "../site.config.js";
import { PageShell } from "../components/layout/PageShell.jsx";
import { BackButton } from "../components/layout/BackButton.jsx";

export function meta() {
  return [
    { title: `Contact — ${siteConfig.brandName}` },
    { name: "description", content: `How to report bugs or reach ${siteConfig.brandName}.` },
    { tagName: "link", rel: "canonical", href: `${siteConfig.baseUrl}/contact` },
  ];
}

export default function ContactRoute() {
  return (
    <PageShell>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <BackButton fallbackTo="/" fallbackLabel="Back to home" />

        <div className="mt-6 max-w-2xl space-y-6">
          <h1 className="font-display text-4xl font-extrabold">Contact</h1>
          <p className="text-base leading-relaxed text-muted">
            Found a bug, edge case, or accessibility issue? Please open an issue on the project repository so it can be tracked and fixed.
          </p>
          <div className="flex flex-wrap gap-3">
            {siteConfig.repositoryUrl && (
              <a
                href={siteConfig.repositoryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-ink bg-surface px-5 py-2 font-semibold text-ink hover:bg-marigold hover:text-[#14123A]"
              >
                Open GitHub Repository
              </a>
            )}
            {siteConfig.contactEmail && (
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-ink bg-cobalt px-5 py-2 font-semibold text-white"
              >
                Email {siteConfig.contactEmail}
              </a>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
