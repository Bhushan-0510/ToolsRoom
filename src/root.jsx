import { domMax, LazyMotion, MotionConfig } from "motion/react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Scripts,
  ScrollRestoration,
} from "react-router";
import "./styles/app.css";
import { siteConfig } from "./site.config.js";
import { NavigationHistoryProvider } from "./hooks/useNavigationHistory.js";
import { SmartPayloadProvider } from "./hooks/useSmartPayload.js";
import { AppChrome } from "./components/layout/PageShell.jsx";

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('th:v1:theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}else if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.setAttribute('data-theme','dark');}}catch(e){}if(!window.__thPreSearchBound){window.__thPreSearchBound=true;window.__thPreSearchHandler=function(e){if(((e.ctrlKey||e.metaKey)&&e.key&&e.key.toLowerCase()==='k')||(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(INPUT|TEXTAREA|SELECT)$/i.test((document.activeElement&&document.activeElement.tagName)||''))){e.preventDefault();window.__thPendingSearch=true;}};window.addEventListener('keydown',window.__thPreSearchHandler,true);}})();`;

export function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0D362F" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <Meta />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-bg text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[10px] focus:border focus:border-line focus:bg-surface focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
        >
          Skip to main content
        </a>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return (
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion="user">
        <NavigationHistoryProvider>
          <SmartPayloadProvider>
            <AppChrome />
          </SmartPayloadProvider>
        </NavigationHistoryProvider>
      </MotionConfig>
    </LazyMotion>
  );
}

export function ErrorBoundary({ error }) {
  let title = "Something went wrong";
  let message = "An unexpected error occurred in the browser.";

  if (isRouteErrorResponse(error)) {
    title = error.status === 404 ? "Page not found" : `Error ${error.status}`;
    message = error.statusText || message;
  } else if (import.meta.env.DEV && error instanceof Error) {
    message = error.message;
  }

  return (
    <main id="main-content" className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
      <div className="rounded-[20px] border-[1.5px] border-line bg-surface p-8">
        <p className="font-display text-sm font-bold text-muted">{siteConfig.brandName}</p>
        <h1 className="mt-2 font-display text-3xl font-bold">{title}</h1>
        <p className="mt-3 text-muted">{message}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center rounded-[10px] bg-ink px-5 py-2.5 font-medium text-surface"
          >
            Back to home
          </Link>
          <Link
            to="/tools"
            className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-line bg-bg px-5 py-2.5 font-semibold text-ink"
          >
            Browse all tools
          </Link>
        </div>
      </div>
    </main>
  );
}
