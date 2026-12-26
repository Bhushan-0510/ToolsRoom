import { siteConfig } from "../site.config.js";
import { PageShell } from "../components/layout/PageShell.jsx";
import { BackButton } from "../components/layout/BackButton.jsx";

export function meta() {
  return [
    { title: `Privacy — ${siteConfig.brandName}` },
    { name: "description", content: `Privacy commitments and local storage details for ${siteConfig.brandName}.` },
    { tagName: "link", rel: "canonical", href: `${siteConfig.baseUrl}/privacy` },
  ];
}

export default function PrivacyRoute() {
  return (
    <PageShell>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <BackButton fallbackTo="/" fallbackLabel="Back to home" />

        <div className="mt-6 max-w-2xl space-y-6">
          <h1 className="font-display text-4xl font-extrabold">Privacy</h1>
          <p className="text-base leading-relaxed text-muted">
            {siteConfig.brandName} is built to process everything locally on your device. There are no analytics scripts, no third-party trackers, no ads, and no file or text uploads.
          </p>
          <section className="rounded-[20px] border-[1.5px] border-line bg-surface p-6">
            <h2 className="font-display text-xl font-bold">What is stored in your browser</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Only lightweight preferences are saved in <code className="font-mono text-ink">localStorage</code> under the <code className="font-mono text-ink">th:v1:</code> prefix:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
              <li><code className="font-mono text-ink">th:v1:theme</code> — your light or dark theme preference.</li>
              <li><code className="font-mono text-ink">th:v1:favorites</code> — IDs of tools you bookmarked.</li>
              <li><code className="font-mono text-ink">th:v1:recent</code> — up to 6 recently opened tool IDs.</li>
              <li><code className="font-mono text-ink">th:v1:pomodoro</code> — Pomodoro timer duration settings and active countdown phase/end timestamp for refresh recovery.</li>
            </ul>
            <p className="mt-3 text-sm text-muted">
              Tool inputs and outputs (such as text, JSON, images, or tax amounts) are never persisted to <code className="font-mono text-ink">localStorage</code> or sent over the network.
            </p>
          </section>
          <section className="rounded-[20px] border-[1.5px] border-line bg-surface p-6">
            <h2 className="font-display text-xl font-bold">Hosting & server logs</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              This site is served as static files. Your hosting provider (such as Vercel) may keep standard HTTP access logs (IP address, user agent, and requested path) as part of normal infrastructure operations.
            </p>
          </section>
        </div>
      </div>
    </PageShell>
  );
}
