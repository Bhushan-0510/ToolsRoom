import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "../site.config.js";
import { PageShell } from "../components/layout/PageShell.jsx";
import { BackButton } from "../components/layout/BackButton.jsx";

export function meta() {
  return [
    { title: `About — ${siteConfig.brandName}` },
    { name: "description", content: `Learn how ${siteConfig.brandName} works locally in your browser.` },
    { tagName: "link", rel: "canonical", href: `${siteConfig.baseUrl}/about` },
  ];
}

export default function AboutRoute() {
  return (
    <PageShell>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <BackButton fallbackTo="/" fallbackLabel="Back to home" />

        <div className="mt-6 max-w-2xl space-y-6">
          <h1 className="font-display text-4xl font-extrabold">About {siteConfig.brandName}</h1>
          <p className="text-base leading-relaxed text-muted">
            {siteConfig.brandName} is a focused workbench of everyday calculators, text utilities, developer helpers, and media tools. Every utility is engineered to run directly inside your browser using standard Web APIs—without logins, subscriptions, or server round-trips.
          </p>
          <p className="text-base leading-relaxed text-muted">
            Each tool is isolated in its own module and loaded only when you open it, keeping the homepage fast and lightweight.
          </p>
          <p className="border-t border-line pt-4 text-sm text-muted">
            Independently crafted by{" "}
            <a
              href={siteConfig.creatorUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${siteConfig.creatorName} portfolio (opens in new tab)`}
              className="th-creator-link font-editorial text-base italic text-primary"
            >
              <span aria-hidden="true" className="th-creator-link-pill bg-accent-soft" />
              <span className="th-creator-link-text relative">{siteConfig.creatorName}</span>
              <ArrowUpRight className="th-creator-link-arrow relative" strokeWidth={2} aria-hidden="true" />
            </a>{" "}
            with a focus on speed, accessibility, and local-first privacy.
          </p>
          <Link
            to="/tools"
            className="th-btn inline-flex min-h-[44px] items-center rounded-[10px] bg-primary px-5 py-2 text-sm font-semibold text-[#FBFAF6] no-underline hover:opacity-90 dark:text-[#0A0E0D]"
          >
            Browse all tools
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
