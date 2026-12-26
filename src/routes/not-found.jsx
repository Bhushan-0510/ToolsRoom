import { Link } from "react-router";
import { siteConfig } from "../site.config.js";
import { PageShell } from "../components/layout/PageShell.jsx";
import { BackButton } from "../components/layout/BackButton.jsx";

export function meta() {
  return [
    { title: `Page Not Found — ${siteConfig.brandName}` },
    { name: "robots", content: "noindex" },
  ];
}

export default function NotFound() {
  return (
    <PageShell>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <BackButton fallbackTo="/" fallbackLabel="Back to home" />

        <div className="mt-6 rounded-[20px] border-[1.5px] border-line bg-surface p-8">
          <p className="font-mono text-sm font-semibold text-muted">404</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold">Page not found</h1>
          <p className="mt-2 text-muted">
            The page or tool you requested does not exist or is currently inactive.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center rounded-[10px] bg-ink px-5 py-2.5 text-sm font-medium text-surface no-underline hover:opacity-90"
            >
              Back to home
            </Link>
            <Link
              to="/tools"
              className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-line bg-bg px-5 py-2.5 font-semibold text-ink"
            >
              All tools
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
